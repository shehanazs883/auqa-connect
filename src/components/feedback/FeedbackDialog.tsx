
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Star, ImagePlus, Loader2 } from 'lucide-react';
import type { Order } from '@/lib/types';
import Image from 'next/image';

interface FeedbackDialogProps {
  order: Order;
  onSubmit: (order: Order, feedback: any) => void;
}

export function FeedbackDialog({ order, onSubmit }: FeedbackDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate async submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    onSubmit(order, { rating, title, comment, image });
    setIsSubmitting(false);
    setIsOpen(false);
    // Reset form
    setRating(0);
    setTitle('');
    setComment('');
    setImage(null);
    setImagePreview(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">Leave Feedback</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Leave Feedback for {order.product.name}</DialogTitle>
          <DialogDescription>
            Share your experience to help other buyers.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-6 py-4">
            <div>
                <Label className="mb-2 block">Your Rating</Label>
                <div className="flex items-center gap-1">
                {[...Array(5)].map((_, index) => {
                    const starValue = index + 1;
                    return (
                    <Star
                        key={starValue}
                        className={`h-8 w-8 cursor-pointer ${
                        starValue <= (hoverRating || rating)
                            ? 'text-accent fill-accent'
                            : 'text-muted-foreground/30'
                        }`}
                        onClick={() => setRating(starValue)}
                        onMouseEnter={() => setHoverRating(starValue)}
                        onMouseLeave={() => setHoverRating(0)}
                    />
                    );
                })}
                </div>
            </div>
            <div className="grid gap-2">
                <Label htmlFor="title">Review Title</Label>
                <Input id="title" placeholder="e.g. Best prawns ever!" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="comment">Your Review</Label>
                <Textarea id="comment" placeholder="Tell us more about your experience..." value={comment} onChange={e => setComment(e.target.value)} required />
            </div>
            <div className="grid gap-2">
                 <Label htmlFor="picture">Add a Photo</Label>
                 <div className="relative flex justify-center items-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50">
                    <Input id="picture" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleImageChange} accept="image/*" />
                    {imagePreview ? (
                        <Image src={imagePreview} alt="Image preview" fill className="object-contain rounded-lg p-2"/>
                    ) : (
                        <div className="text-center text-muted-foreground">
                            <ImagePlus className="mx-auto h-8 w-8 mb-2"/>
                            <p className="text-sm">Click to upload an image</p>
                        </div>
                    )}
                 </div>
            </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting || rating === 0}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Review
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
