"use client";
import { setCSRF } from "@/lib/features/session";
import { useAppDispatch } from "@/lib/hooks";
import { fetchCSRFToken } from "@/utils/api-client/csrf";
import { useEffect } from "react";

export default function CSRF() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    (async () => {
      const token = await fetchCSRFToken();
      if (token) {
        dispatch(setCSRF(token));
      }
    })();
  }, [dispatch]);

  return null;
}
