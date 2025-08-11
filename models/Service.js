const mongoose = require('mongoose');
const AccordionItemSchema = require("./AccordionItem");


const PaymentPlanSchema = new mongoose.Schema({
  title: { type: String, required: true },
  planIcon: { type: String, default: null },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  accordionItems: [AccordionItemSchema],
});

const ServiceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  courseIcon: { type: String, default: null },
  order: { type: Number, default: 1 },
  paymentPlans: [PaymentPlanSchema],
});

const Service = mongoose.model('Service', ServiceSchema);
module.exports = Service;
