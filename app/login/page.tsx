"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { SurfaceCard } from "@/components/ui/surface-card";
import { useLogin } from "@/hooks/use-auth";

const inputClass =
  "h-11 rounded-2xl border border-[var(--color-line)] bg-white px-3 text-sm text-[var(--color-ink)] outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10";

export default function LoginPage() {
  const router = useRouter();
  const login = useLogin();
  const [email, setEmail] = useState("demo@certnavi.kr");
  const [password, setPassword] = useState("demo1234!");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    login.mutate(
      { email, password },
      {
        onSuccess: () => router.push("/my")
      }
    );
  };

  return (
    <PageSection eyebrow="Account" title="로그인" description="저장, 알림, 프로필 기능을 사용자 계정 기준으로 사용합니다.">
      <SurfaceCard className="mx-auto max-w-xl p-6" variant="default">
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
            이메일
            <input className={inputClass} type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
            비밀번호
            <input className={inputClass} type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          {login.isError ? (
            <p className="rounded-2xl bg-[#fff1ef] px-4 py-3 text-sm font-semibold text-[#b42318]">
              이메일 또는 비밀번호를 확인해주세요.
            </p>
          ) : null}
          <Button type="submit" disabled={login.isPending}>
            {login.isPending ? "로그인 중" : "로그인"}
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-[var(--color-slate-600)]">
          계정이 없나요?{" "}
          <Link className="font-semibold text-[var(--color-accent-strong)]" href="/register">
            회원가입
          </Link>
        </p>
      </SurfaceCard>
    </PageSection>
  );
}
