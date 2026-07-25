"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { setCartDrawerOpen } from "@/redux/slices/uiSlice";
import { removeFromCart, clearCart } from "@/redux/slices/cartSlice";
import Drawer from "../ui/Drawer";
import Button from "../ui/Button";

export default function CartDrawer() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.cartDrawerOpen);
  const items = useAppSelector((state) => state.cart.items);
  const totalAmount = useAppSelector((state) => state.cart.totalAmount);

  const handleRemove = (id: string, title: string) => {
    dispatch(removeFromCart(id));
    toast.success(`Removed ${title} from cart`);
  };

  const handleCheckout = () => {
    dispatch(setCartDrawerOpen(false));
    router.push("/checkout");
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={() => dispatch(setCartDrawerOpen(false))}
      title="Your Cart"
    >
      <div className="h-full flex flex-col justify-between">
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 gap-4">
            <div className="rounded-full bg-muted p-4">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-base font-semibold">Your cart is empty</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Explore our courses and services to add items.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-1">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-3 border border-border bg-muted/20 rounded-xl hover:bg-muted/40 transition-colors"
              >
                {item.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-16 w-16 rounded-lg object-cover bg-muted shrink-0"
                  />
                ) : (
                  <div className="h-16 w-16 rounded-lg bg-muted flex items-center justify-center shrink-0 font-bold text-muted-foreground text-xs uppercase">
                    {item.type}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold truncate">{item.title}</h4>
                  <span className="inline-block px-2 py-0.5 mt-1 rounded-full text-xxs font-bold uppercase bg-accent/10 text-accent">
                    {item.type}
                  </span>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className="text-sm font-bold">${item.price}</span>
                  <button
                    onClick={() => handleRemove(item.id, item.title)}
                    className="text-muted-foreground hover:text-accent p-1 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <div className="border-t border-border pt-4 mt-4 space-y-4">
            <div className="flex items-center justify-between text-base font-bold">
              <span>Total</span>
              <span>${totalAmount}</span>
            </div>
            <Button className="w-full" size="lg" onClick={handleCheckout}>
              Checkout
            </Button>
          </div>
        )}
      </div>
    </Drawer>
  );
}
