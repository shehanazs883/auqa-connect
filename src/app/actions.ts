'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const productFormSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  price: z.coerce.number().min(1),
  type: z.string(),
});

type ProductFormValues = z.infer<typeof productFormSchema>;

export async function addProduct(data: ProductFormValues) {
  const validatedFields = productFormSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Invalid data provided.',
    };
  }

  try {
    // In a real application, you would save this data to a database.
    // For now, we'll simulate that by logging to the console.
    console.log('New product added:', validatedFields.data);
    
    // We would also handle file uploads to a storage service here.

    // Revalidate paths to reflect the new data on pages that list products.
    revalidatePath('/dashboard/farmer');
    revalidatePath('/products');

    return { success: true, message: 'Your new product has been listed.' };

  } catch (error) {
    console.error('Error adding product:', error);
    return {
      success: false,
      message: 'Failed to add product.',
    };
  }
}
