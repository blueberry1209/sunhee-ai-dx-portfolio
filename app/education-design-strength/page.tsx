import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { Header } from "@/components/header";
import { contactMailto, heroStats, sectionImages, strengths } from "@/data/site-content";

export default function EducationDesignStrengthPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
      <Header />

      <section className="pt-16">
        <div className="section-shell">
          <div className="soft-panel rounded-[36px] p-8 md:p-10">
            <p className="eyebrow">Education Design Strength</p>
            <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <h1 className="display-type text-[38px] text-white sm:text-[48px] md:text-[62px]">교육 설계 강점</h1>
                <p className="mt-5 max-w-2xl text-[17px] leading-[1.85] text-[var(--color-body)] md:text-[19px]">
                  비전공자도 따라오는 설명력, 기관 목적에 맞춘 맞춤 설계, 결과물이 남는 실습 운영을 한 페이지에서 정리했습니다.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={contactMailto}>교육 문의하기</ButtonLink>
                <ButtonLink href="/" variant="secondary">
                  홈으로 돌아가기
                </ButtonLink>
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {strengths.map((strength) => (
                <article key={strength.title} className="card-panel rounded-[28px] p-6 md:p-7">
                  <div className="flex items-start gap-3">
                    <BadgeCheck size={18} className="mt-1 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                    <div>
                      <h2 className="text-[24px] font-extrabold leading-[1.3] tracking-[-0.03em] text-white md:text-[30px]">
                        {strength.title}
                      </h2>
                      <p className="mt-4 text-[16px] leading-[1.85] text-[var(--color-body)] md:text-[17px]">
                        {strength.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
              <div className="overflow-hidden rounded-[32px] border border-[var(--color-line)]">
                <div className="relative aspect-[16/9]">
                  <Image
                    src={sectionImages.heinstein.src}
                    alt={sectionImages.heinstein.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-[32px] border border-[var(--color-line)]">
                <div className="relative aspect-[16/9]">
                  <Image
                    src={sectionImages.classroom.src}
                    alt={sectionImages.classroom.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="card-panel rounded-[28px] p-6 md:p-7">
                  <strong className="block text-[42px] font-extrabold tracking-[-0.05em] text-white md:text-[54px]">
                    {stat.value}
                  </strong>
                  <span className="mt-3 block text-[16px] leading-[1.7] text-[var(--color-body)]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
