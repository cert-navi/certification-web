"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { SurfaceCard } from "@/components/ui/surface-card";
import { useRegister } from "@/hooks/use-auth";

const inputClass =
  "h-11 rounded-2xl border border-[var(--color-line)] bg-white px-3 text-sm text-[var(--color-ink)] outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10";

export default function RegisterPage() {
  const router = useRouter();
  const register = useRegister();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    register.mutate(
      { displayName, email, password },
      {
        onSuccess: () => router.push("/my")
      }
    );
  };

  return (
    <PageSection eyebrow="Account" title="회원가입" description="MVP 단계의 이메일/비밀번호 기반 계정을 생성합니다.">
      <SurfaceCard className="mx-auto max-w-xl p-6" variant="default">
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
            이름
            <input className={inputClass} value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="예: 김자격" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
            이메일
            <input className={inputClass} type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
            비밀번호
            <input className={inputClass} type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          <p className="text-xs leading-6 text-[var(--color-slate-500)]">비밀번호는 8자 이상으로 입력해주세요.</p>
          {register.isError ? (
            <p className="rounded-2xl bg-[#fff1ef] px-4 py-3 text-sm font-semibold text-[#b42318]">
              회원가입에 실패했습니다. 이메일이 이미 사용 중인지 확인해주세요.
            </p>
          ) : null}
          <Button type="submit" disabled={register.isPending}>
            {register.isPending ? "가입 중" : "회원가입"}
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-[var(--color-slate-600)]">
          이미 계정이 있나요?{" "}
          <Link className="font-semibold text-[var(--color-accent-strong)]" href="/login">
            로그인
          </Link>
        </p>
      </SurfaceCard>
    </PageSection>
  );
}
