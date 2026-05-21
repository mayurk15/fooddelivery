import { Input } from "@/components/ui/input";
import { MapPin } from "lucide-react";

export default function LocationInput() {
  return (
    <div className="relative w-72">
      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
      <Input
        className="pl-10"
        placeholder="Enter your delivery location"
      />
    </div>
  );
}
