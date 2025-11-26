export const dataFormTypes = {
  appleId: {
    title: "ثبت سفارش اپل آیدی",
    color: "#22222b",
  },
};

export const listQuantity = new Array(10)?.fill(1)?.map((e, i) => ({
  value: i + 1,
  label: `${i + 1} عدد`,
}));
