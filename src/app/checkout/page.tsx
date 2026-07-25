"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { toast } from "sonner";
import { CreditCard, ShieldCheck, ShoppingBag, ArrowLeft, Loader2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { clearCart } from "@/redux/slices/cartSlice";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const checkoutSchema = zod.object({
  fullName: zod.string().min(3, "Full name must be at least 3 characters"),
  email: zod.string().email("Please enter a valid email address"),
  address: zod.string().min(5, "Address must be at least 5 characters"),
  city: zod.string().min(2, "City must be at least 2 characters"),
  zipCode: zod.string().min(4, "Zip code must be at least 4 characters"),
  cardName: zod.string().min(3, "Cardholder name must be at least 3 characters"),
  cardNumber: zod.string().length(16, "Card number must be exactly 16 digits"),
  cardExpiry: zod.string().regex(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, "Expiry must be MM/YY"),
  cardCvc: zod.string().length(3, "CVC must be exactly 3 digits"),
});

type CheckoutForm = zod.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const subtotal = useAppSelector((state) => state.cart.totalAmount);
  const tax = Number((subtotal * 0.08).toFixed(2));
  const total = Number((subtotal + tax).toFixed(2));

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (data: CheckoutForm) => {
    // Simulate transaction delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    toast.success("Order Placed Successfully!", {
      description: "You have been enrolled, check your email for access instructions.",
    });
    dispatch(clearCart());
    router.push("/");
  };

  if (cartItems.length === 0) {
    return (
      <div className="py-24 bg-background min-h-[70vh] flex items-center justify-center">
        <Container className="max-w-md text-center space-y-6">
          <div className="rounded-full bg-muted p-4 inline-flex items-center justify-center">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-foreground">Your checkout cart is empty</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              You must add courses or services to your cart before proceeding to the checkout checkout screen.
            </p>
          </div>
          <Link href="/courses" className="inline-block">
            <Button variant="primary">Browse Courses</Button>
          </Link>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-10 text-left">
        {/* Back Link */}
        <Link href="/" onClick={(e) => { e.preventDefault(); router.back(); }} className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors group">
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back</span>
        </Link>

        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Order Summary</span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground leading-tight">
            Checkout checkout.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Fill in your billing details and complete the mock transaction to finalize your enrollment.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Form Content Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step 1: Billing */}
            <div className="p-6 md:p-8 rounded-3xl border border-border bg-card/65 shadow-xs space-y-6">
              <h3 className="text-lg font-bold text-foreground border-b border-border/60 pb-3 flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-accent/10 text-accent flex items-center justify-center text-xs font-bold">1</span>
                <span>Billing Address</span>
              </h3>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-xxs font-bold text-muted-foreground uppercase">Full Name</span>
                    <Input placeholder="John Doe" error={errors.fullName?.message} {...register("fullName")} />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xxs font-bold text-muted-foreground uppercase">Email Address</span>
                    <Input type="email" placeholder="john@example.com" error={errors.email?.message} {...register("email")} />
                  </div>
                </div>
                
                <div className="space-y-1">
                  <span className="text-xxs font-bold text-muted-foreground uppercase">Shipping Address</span>
                  <Input placeholder="100 Pine Street Suite 2" error={errors.address?.message} {...register("address")} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-xxs font-bold text-muted-foreground uppercase">City</span>
                    <Input placeholder="San Francisco" error={errors.city?.message} {...register("city")} />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xxs font-bold text-muted-foreground uppercase">Zip Code</span>
                    <Input placeholder="94111" error={errors.zipCode?.message} {...register("zipCode")} />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Payment */}
            <div className="p-6 md:p-8 rounded-3xl border border-border bg-card/65 shadow-xs space-y-6">
              <h3 className="text-lg font-bold text-foreground border-b border-border/60 pb-3 flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-accent/10 text-accent flex items-center justify-center text-xs font-bold">2</span>
                <span>Payment Details</span>
              </h3>
              
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xxs font-bold text-muted-foreground uppercase">Cardholder Name</span>
                  <Input placeholder="John Doe" error={errors.cardName?.message} {...register("cardName")} />
                </div>

                <div className="space-y-1">
                  <span className="text-xxs font-bold text-muted-foreground uppercase">Card Number</span>
                  <div className="relative">
                    <Input placeholder="0000000000000000" error={errors.cardNumber?.message} {...register("cardNumber")} />
                    <CreditCard className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-xxs font-bold text-muted-foreground uppercase">Expiry Date</span>
                    <Input placeholder="MM/YY" error={errors.cardExpiry?.message} {...register("cardExpiry")} />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xxs font-bold text-muted-foreground uppercase">CVC Code</span>
                    <Input placeholder="123" error={errors.cardCvc?.message} {...register("cardCvc")} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Summary Column */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="p-6 rounded-3xl border border-border bg-card/75 shadow-xs space-y-6">
              <h3 className="text-sm font-bold text-foreground uppercase tracking-wide border-b border-border pb-3">
                Items Checkout List
              </h3>

              <div className="max-h-[220px] overflow-y-auto pr-1 space-y-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 justify-between text-xs border-b border-border/30 pb-2">
                    <div className="min-w-0">
                      <div className="font-bold text-foreground truncate">{item.title}</div>
                      <div className="text-[10px] text-accent uppercase font-bold mt-0.5">{item.type}</div>
                    </div>
                    <span className="font-bold text-foreground shrink-0">${item.price}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-border pt-4 text-xs font-semibold text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span className="text-foreground">${subtotal}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Processing Tax (8%)</span>
                  <span className="text-foreground">${tax}</span>
                </div>
                <div className="flex items-center justify-between text-sm font-black text-foreground pt-2 border-t border-border/30">
                  <span>Total Due</span>
                  <span>${total}</span>
                </div>
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full gap-2 justify-center" size="lg">
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <span>Submit Payment</span>
                )}
              </Button>

              <div className="flex items-center gap-2 text-xxs font-semibold text-muted-foreground justify-center pt-2">
                <ShieldCheck className="h-4 w-4 text-accent shrink-0" />
                <span>SSL Encrypted Checkout Protection</span>
              </div>
            </div>
          </div>
        </form>
      </Container>
    </div>
  );
}
