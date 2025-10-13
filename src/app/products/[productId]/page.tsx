
import {redirect} from 'next/navigation';
 
export default function Products({params}: {params: {productId: string}}) {
  redirect(`/en/products/${params.productId}`);
}
