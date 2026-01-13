import { getProductById } from "@/lib/api";

type Props = {
  params: { id: string };
};

export default async function ProductDetails({ params }: Props) {
  const product = await getProductById(params.id);

  return (
    <div className="p-6 max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-96 object-contain"
      />

      <div>
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="text-gray-500 mb-2">{product.category}</p>
        <p className="mb-4">{product.description}</p>
        <p className="text-xl font-semibold">₹ {product.price}</p>
      </div>
    </div>
  );
}
