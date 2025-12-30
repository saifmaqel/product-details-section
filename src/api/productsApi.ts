export async function getProduct(id: string) {
  const product = await fetch(
    "https://www.greatfrontend.com/api/projects/challenges/e-commerce/products/" +
      id
  );
  return product;
}
