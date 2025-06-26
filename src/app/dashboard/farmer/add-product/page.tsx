import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function AddProductPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Product</CardTitle>
        <CardDescription>
          Fill in the details below to list a new seafood product.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-6">
          <div className="grid gap-3">
            <Label htmlFor="name">Product Name</Label>
            <Input
              id="name"
              type="text"
              className="w-full"
              placeholder="e.g. Fresh Jumbo Prawns"
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe your product, its quality, and source."
            />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="grid gap-3">
                <Label htmlFor="price">Price per kg ($)</Label>
                <Input id="price" type="number" placeholder="15.99" />
            </div>
            <div className="grid gap-3">
                <Label htmlFor="type">Product Type</Label>
                <Select>
                <SelectTrigger id="type" aria-label="Select type">
                    <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="prawn">Prawn</SelectItem>
                    <SelectItem value="fish">Fish</SelectItem>
                    <SelectItem value="crab">Crab</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                </SelectContent>
                </Select>
            </div>
          </div>
          <div className="grid gap-3">
            <Label htmlFor="picture">Product Image</Label>
            <Input id="picture" type="file" />
          </div>

          <div className="flex justify-end gap-2">
             <Button variant="outline">Cancel</Button>
             <Button>Save Product</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
