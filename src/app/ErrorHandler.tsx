'use client';

import { useErrorReporting } from "@/hooks/useErrorReporting";

export default function ErrorHandler() {
  useErrorReporting();
  return null;
}
