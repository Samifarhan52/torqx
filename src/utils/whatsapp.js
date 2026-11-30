import { WHATSAPP_NUMBER } from '../data/torqxData';

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export function generateId(prefix) {
  const stamp = Date.now().toString().slice(-5);
  const rand = Math.floor(100 + Math.random() * 900);
  return `TORQX-${prefix}-${stamp}${rand}`;
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatOrderWhatsAppMessage(order) {
  const itemLines = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.sku}) x ${item.qty} = ${formatINR(item.price * item.qty)}`
    )
    .join('\n');

  return [
    `*NEW TORQX STOCK ORDER*`,
    `Receipt ID: *${order.id}*`,
    `Date: ${order.createdAtLabel}`,
    ``,
    `*Customer Details*`,
    `Name: ${order.customer.name}`,
    `Phone: ${order.customer.phone}`,
    `Fulfillment: ${order.fulfillment}`,
    order.customer.address ? `Address: ${order.customer.address}` : null,
    order.customer.vehicleNote ? `Vehicle Note: ${order.customer.vehicleNote}` : null,
    `Payment Mode: ${order.paymentMethod}`,
    ``,
    `*Ordered Stock Items*`,
    itemLines,
    ``,
    `Subtotal: ${formatINR(order.subtotal)}`,
    `GST (18%): ${formatINR(order.gst)}`,
    order.deliveryFee > 0 ? `Pickup/Delivery Fee: ${formatINR(order.deliveryFee)}` : null,
    `*Grand Total: ${formatINR(order.total)}*`,
    order.notes ? `\nSpecial Instructions: ${order.notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

export function formatAppointmentWhatsAppMessage(booking) {
  const servicesList =
    booking.services.length > 0 ? booking.services.join(', ') : 'Custom Consultation';

  return [
    `*NEW TORQX APPOINTMENT / VEHICLE BOOKING*`,
    `Booking Receipt ID: *${booking.id}*`,
    `Submitted: ${booking.createdAtLabel}`,
    ``,
    `*Customer & Handover Mode*`,
    `Name: ${booking.customerName}`,
    `Phone: ${booking.phone}`,
    `Mode: *${booking.handoverMode}*`,
    booking.handoverMode === 'Doorstep Vehicle Pickup & Drop'
      ? `Pickup Address: ${booking.pickupAddress}`
      : `Drop-off: Torqx Flagship Studio`,
    `Preferred Date & Slot: ${booking.date} | ${booking.timeSlot}`,
    ``,
    `*Vehicle Details*`,
    `Type: ${booking.vehicleType}`,
    `Make & Model: ${booking.vehicleModel}`,
    booking.regNumber ? `Registration No: ${booking.regNumber}` : null,
    ``,
    `*Dismantle & Fixing Status*`,
    `Status: *${booking.dismantleStatus}*`,
    ``,
    `*Requested Services*`,
    servicesList,
    ``,
    `*Exact Customer Requirements / Notes*`,
    booking.exactRequirements,
    ``,
    booking.estimatedTotal > 0
      ? `Estimated Starting Quote: ${formatINR(booking.estimatedTotal)} (Final quote after physical inspection)`
      : `Quote: To be confirmed after inspection`,
  ]
    .filter(Boolean)
    .join('\n');
}
