// Order tracking steps, shared by the merchant and student APIs. "delivered" is always the last step and is
// set through order-fulfil (that is the step that releases the merchant's money).
export const STAGES = {
  physical: ["paid", "preparing", "shipped", "delivered"],
  service: ["paid", "in_progress", "delivered"],
  digital: ["paid", "delivered"],
};
export const STAGE_LABEL = { paid: "Order placed", preparing: "Preparing", in_progress: "In progress", shipped: "Shipped", delivered: "Delivered" };
export const stageOf = (o) => o.stage || (o.fulfillment === "delivered" ? "delivered" : "paid");
