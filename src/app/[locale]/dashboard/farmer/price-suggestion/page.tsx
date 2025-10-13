import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PriceSuggestionForm } from "@/components/ai/PriceSuggestionForm";

export default function PriceSuggestionPage() {
  return (
    <div className="grid md:grid-cols-1 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Price Suggestion</CardTitle>
          <CardDescription>
            Get a fair market price suggestion for your seafood. Fill in the
            details below and our AI will provide a recommendation based on
            current market data.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <PriceSuggestionForm />
        </CardContent>
      </Card>
    </div>
  );
}
