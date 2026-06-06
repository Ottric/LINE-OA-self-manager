"use client";

import { editorConfig } from "@/components/sender/editorConfig";
import { SenderProvider } from "@/components/sender/provider";

import { LexicalComposer } from "@lexical/react/LexicalComposer";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LexicalComposer initialConfig={editorConfig}>
      <SenderProvider>{children}</SenderProvider>
    </LexicalComposer>
  );
}
