type DeliveryMethod = "pickup" | "courier";

interface Order {
  productName: string;
  unitPrice: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  isUrgent: boolean;
}

function validateOrder(order: Order): string | null {
  if (order.productName.trim().length === 0) {
    return "Название товара не должно быть пустым или состоять только из пробелов.";
  }

  if (!Number.isFinite(order.unitPrice) || order.unitPrice < 0) {
    return "Цена единицы должна быть неотрицательным конечным числом.";
  }

  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "Количество должно быть положительным целым числом.";
  }

  return null;
}

function calculateOrder(order: Order) {
  const subtotal = order.unitPrice * order.quantity;
  const deliveryCost = order.deliveryMethod === "courier" ? 300 : 0;
  const urgencyCost = order.isUrgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgencyCost;

  return { subtotal, deliveryCost, urgencyCost, total };
}

function printOrder(order: Order): void {
  const error = validateOrder(order);

  if (error !== null) {
    console.log(`Ошибка заказа «${order.productName}»: ${error}`);
    return;
  }

  const cost = calculateOrder(order);

  console.log(`Товар: ${order.productName}`);
  console.log(`Цена единицы: ${order.unitPrice} руб.`);
  console.log(`Количество: ${order.quantity}`);
  console.log(`Способ получения: ${order.deliveryMethod}`);
  console.log(`Срочный заказ: ${order.isUrgent ? "да" : "нет"}`);
  console.log(`Подытог: ${cost.subtotal} руб.`);
  console.log(`Доставка: ${cost.deliveryCost} руб.`);
  console.log(`Срочность: ${cost.urgencyCost} руб.`);
  console.log(`Итого: ${cost.total} руб.`);
  console.log("");
}

const orders: Order[] = [
  {
    productName: "Визитки",
    unitPrice: 5,
    quantity: 100,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    productName: "Баннер",
    unitPrice: 1500,
    quantity: 2,
    deliveryMethod: "courier",
    isUrgent: true,
  },
  {
    productName: "Наклейки",
    unitPrice: 12.5,
    quantity: 40,
    deliveryMethod: "courier",
    isUrgent: false,
  },
];

for (const order of orders) {
  printOrder(order);
}
