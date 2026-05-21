import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<"user" | "admin">("user");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
    address: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!isLogin) {
        // Validation for signup
        if (!formData.name || !formData.email || !formData.password || !formData.phone) {
          throw new Error("Please fill all required fields");
        }
        if (formData.password.length < 6) {
          throw new Error("Password must be at least 6 characters");
        }
      }

      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const payload = isLogin
        ? { email: formData.email, password: formData.password }
        : { ...formData, role };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message);
      }

      const data = await response.json();
      toast({
        title: "Success",
        description: data.message,
      });

      // Redirect based on role
      if (data.user?.role === "admin") {
        setLocation("/admin");
      } else {
        setLocation("/");
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 to-red-500 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">
            {isLogin ? "Login" : "Create Account"}
          </CardTitle>
          <CardDescription>
            {isLogin
              ? "Welcome back to Foodie"
              : "Join Foodie and start ordering"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <Input
                  placeholder="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <Input
                  placeholder="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                <Input
                  placeholder="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                />
                <div className="space-y-3 pt-2">
                  <Label>I am a:</Label>
                  <RadioGroup value={role} onValueChange={(v) => setRole(v as "user" | "admin")}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="user" id="user-role" />
                      <Label htmlFor="user-role" className="font-normal cursor-pointer">User - Order food</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="admin" id="admin-role" />
                      <Label htmlFor="admin-role" className="font-normal cursor-pointer">Admin - Manage restaurants</Label>
                    </div>
                  </RadioGroup>
                </div>
              </>
            )}

            <Input
              placeholder="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <Input
              placeholder="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />



            <Button
              type="submit"
              className="w-full bg-pink-600 hover:bg-pink-700"
              disabled={loading}
            >
              {loading
                ? "Loading..."
                : isLogin
                  ? "Login"
                  : "Create Account"}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setFormData({
                    email: "",
                    password: "",
                    name: "",
                    phone: "",
                    address: "",
                  });
                }}
                className="ml-2 text-pink-600 hover:underline font-semibold"
              >
                {isLogin ? "Sign Up" : "Login"}
              </button>
            </p>
          </div>

          {isLogin && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm">
              <p className="font-semibold text-gray-700 mb-2">Demo Credentials:</p>
              <p className="text-gray-600">
                <strong>Admin:</strong> admin@foodie.com / password123
              </p>
              <p className="text-gray-600">
                <strong>User:</strong> user@foodie.com / password123
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
