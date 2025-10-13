"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  suggestSeafoodPrice,
  SuggestSeafoodPriceInput,
  SuggestSeafoodPriceOutput,
} from "@/ai/flows/suggest-seafood-price";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles, IndianRupee, Lightbulb, ImagePlus } from "lucide-react";

const formSchema = z.object({
  productName: z.string().min(2, "Product name is required."),
  productType: z.string().min(1, "Please select a product type."),
  location: z.string().min(2, "Location is required."),
  weightInKg: z.coerce.number().min(0.1, "Weight must be greater than 0."),
  availability: z.string().min(1, "Please select availability."),
  quality: z.string().min(1, "Please select quality."),
  photo: z.any().optional(),
});

export function PriceSuggestionForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestSeafoodPriceOutput | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: "",
      productType: "",
      location: "",
      weightInKg: 1,
      availability: "",
      quality: "",
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);

    let photoDataUri: string | undefined;
    if (imagePreview) {
      photoDataUri = imagePreview;
    }
    
    try {
      const input: SuggestSeafoodPriceInput = { ...values, photoDataUri };
      const suggestion = await suggestSeafoodPrice(input);
      setResult(suggestion);
    } catch (error) {
      console.error("Error getting price suggestion:", error);
      toast({
        title: "Error",
        description: "Could not fetch price suggestion. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="photo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product Photo</FormLabel>
                <FormControl>
                    <div className="relative flex justify-center items-center w-full h-40 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50">
                        <Input id="picture" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleImageChange} accept="image/*" />
                        {imagePreview ? (
                            <Image src={imagePreview} alt="Image preview" fill className="object-contain rounded-lg p-2"/>
                        ) : (
                            <div className="text-center text-muted-foreground">
                                <ImagePlus className="mx-auto h-8 w-8 mb-2"/>
                                <p className="text-sm">Click to upload a photo</p>
                            </div>
                        )}
                    </div>
                </FormControl>
                <FormDescription>A clear photo helps the AI give a better suggestion.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="productName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Tiger Prawns" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-2 gap-4">
             <FormField
                control={form.control}
                name="productType"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Product Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                        <SelectTrigger>
                        <SelectValue placeholder="Select a type" />
                        </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="Prawn">Prawn</SelectItem>
                        <SelectItem value="Fish">Fish</SelectItem>
                        <SelectItem value="Crab">Crab</SelectItem>
                        <SelectItem value="Dry Seafood">Dry Seafood</SelectItem>
                        <SelectItem value="Pickle">Pickle</SelectItem>
                        <SelectItem value="Ready to Fry">Ready to Fry</SelectItem>
                        <SelectItem value="Ready to Eat">Ready to Eat</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Sale Location</FormLabel>
                    <FormControl>
                    <Input placeholder="e.g. Mumbai" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
          </div>

         <div className="grid grid-cols-2 gap-4">
            <FormField
                control={form.control}
                name="availability"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Availability</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                        <SelectTrigger>
                        <SelectValue placeholder="Select availability" />
                        </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="Seasonal">Seasonal</SelectItem>
                        <SelectItem value="Year-round">Year-round</SelectItem>
                    </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="quality"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Quality</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                        <SelectTrigger>
                        <SelectValue placeholder="Select quality" />
                        </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="Fresh">Fresh</SelectItem>
                        <SelectItem value="Frozen">Frozen</SelectItem>
                        <SelectItem value="Live">Live</SelectItem>
                    </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
                )}
            />
          </div>
           <FormField
            control={form.control}
            name="weightInKg"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Total Weight (kg)</FormLabel>
                <FormControl>
                  <Input type="number" step="0.1" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Get Suggestion
          </Button>
        </form>
      </Form>
      
      <div className="flex items-center justify-center">
        {loading && (
            <div className="text-center text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
                <p>Analyzing market data...</p>
            </div>
        )}
        {result && (
          <Card className="w-full bg-primary/5">
            <CardHeader className="text-center">
              <CardTitle>AI Price Suggestion</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
                <div>
                    <p className="text-sm text-muted-foreground">Suggested Price / kg</p>
                    <div className="flex items-center justify-center text-4xl font-bold text-primary my-2">
                        <IndianRupee className="h-8 w-8 mr-2"/>
                        <span>{result.suggestedPricePerKg.toFixed(0)}</span>
                    </div>
                </div>
                <div className="text-left bg-background p-4 rounded-lg border">
                    <div className="flex items-center font-semibold mb-2">
                        <Lightbulb className="h-5 w-5 mr-2 text-accent" />
                        Reasoning
                    </div>
                    <p className="text-sm text-muted-foreground">{result.reasoning}</p>
                </div>
            </CardContent>
          </Card>
        )}
        {!loading && !result && (
            <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
                <p>Your price suggestion will appear here.</p>
            </div>
        )}
      </div>
    </div>
  );
}
