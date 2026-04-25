"use client";
import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { makeStore, AppStore } from "../lib/store";
import { cloneCart, createCart } from "@/lib/features/user";
import { getCartFromStorage } from "@/utils/local-storage";

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore>(undefined);
  if (!storeRef.current) {
    // Create the store instance the first time this renders
    storeRef.current = makeStore();
  }

  useEffect(() => {
    const cart = getCartFromStorage();
    if (!cart) storeRef.current?.dispatch(createCart());
    else storeRef.current?.dispatch(cloneCart());
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
