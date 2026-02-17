import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Order "mo:core/Order";
import List "mo:core/List";
import Principal "mo:core/Principal";

actor {
  type Item = {
    id : Nat;
    name : Text;
    description : Text;
    priceCents : Nat;
    imageUrl : Text;
    category : Text;
  };

  module Item {
    public func compare(item1 : Item, item2 : Item) : { #less; #equal; #greater } {
      Nat.compare(item1.id, item2.id);
    };
  };

  type LineItem = {
    itemId : Nat;
    quantity : Nat;
    priceCents : Nat;
  };

  type OrderLineItem = {
    itemId : Nat;
    quantity : Nat;
    priceCents : Nat;
  };

  type Order = {
    id : Nat;
    userId : Text;
    lineItems : [OrderLineItem];
    totalCents : Nat;
    deliveryAddress : Text;
    createdAt : Time.Time;
    status : Text;
  };

  type GetOrder = {
    id : Nat;
    userId : Text;
    lineItems : [OrderLineItem];
    totalCents : Nat;
    deliveryAddress : Text;
    createdAt : Time.Time;
    status : Text;
  };

  var nextItemId = 1;
  var nextOrderId = 1;

  let groceryCatalog = Map.empty<Nat, Item>();
  let orders = Map.empty<Nat, Order>();

  public shared ({ caller }) func addItem(name : Text, description : Text, priceCents : Nat, imageUrl : Text, category : Text) : async () {
    if (name == "" or category == "" or priceCents == 0) {
      Runtime.trap("Invalid item details");
    };
    let item : Item = {
      id = nextItemId;
      name;
      description;
      priceCents;
      imageUrl;
      category;
    };
    groceryCatalog.add(nextItemId, item);
    nextItemId += 1;
  };

  public query ({ caller }) func listItems() : async [Item] {
    groceryCatalog.values().toArray().sort();
  };

  public query ({ caller }) func getItem(id : Nat) : async ?Item {
    groceryCatalog.get(id);
  };

  public shared ({ caller }) func placeOrder(lineItems : [LineItem], deliveryAddress : Text) : async GetOrder {
    if (lineItems.size() == 0 or deliveryAddress == "") {
      Runtime.trap("Invalid order details");
    };

    let orderLineItems = List.empty<OrderLineItem>();
    var totalCents = 0;

    for (lineItem in lineItems.values()) {
      let item = switch (groceryCatalog.get(lineItem.itemId)) {
        case (null) { Runtime.trap("Item not found") };
        case (?item) { item };
      };

      let orderLineItem : OrderLineItem = {
        itemId = lineItem.itemId;
        quantity = lineItem.quantity;
        priceCents = item.priceCents * lineItem.quantity;
      };
      orderLineItems.add(orderLineItem);

      totalCents += item.priceCents * lineItem.quantity;
    };

    let order : Order = {
      id = nextOrderId;
      userId = caller.toText();
      lineItems = orderLineItems.toArray();
      totalCents;
      deliveryAddress;
      createdAt = Time.now();
      status = "pending";
    };

    orders.add(nextOrderId, order);
    nextOrderId += 1;

    {
      id = order.id;
      userId = order.userId;
      lineItems = order.lineItems;
      totalCents = order.totalCents;
      deliveryAddress = order.deliveryAddress;
      createdAt = order.createdAt;
      status = order.status;
    };
  };

  public query ({ caller }) func getOrder(id : Nat) : async GetOrder {
    switch (orders.get(id)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        { id = order.id; userId = order.userId; lineItems = order.lineItems; totalCents = order.totalCents; deliveryAddress = order.deliveryAddress; createdAt = order.createdAt; status = order.status };
      };
    };
  };

  public query ({ caller }) func getUserOrders(userId : Text) : async [GetOrder] {
    let userOrders = orders.values().toArray().filter(
      func(o) {
        { id = o.id; userId = o.userId; lineItems = o.lineItems; totalCents = o.totalCents; deliveryAddress = o.deliveryAddress; createdAt = o.createdAt; status = o.status }.userId == userId;
      }
    );
    userOrders.map(
      func(o) {
        { id = o.id; userId = o.userId; lineItems = o.lineItems; totalCents = o.totalCents; deliveryAddress = o.deliveryAddress; createdAt = o.createdAt; status = o.status };
      }
    );
  };
};
