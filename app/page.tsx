import Image from "next/image";
import { BadgeCheck, GraduationCap, Mail, Quote } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { CertificateList } from "@/components/certificate-list";
import { ExperienceList } from "@/components/experience-list";
import { Header } from "@/components/header";
import {
  certificates,
  contactMailto,
  designTasks,
  experienceItems,
  heroBadges,
  heroLabel,
  heroTitle,
  lecturePrograms,
  outcomes,
  sectionImages,
  siteMeta,
  strengths,
  testimonials,
  trustHighlights
} from "@/data/site-content";

const heroBadgeImages = [
  {
    src: "/hero-badges/google-certified-level-1-wide.png",
    alt: "Google for Education Certified Educator Level 1 badge"
  },
  {
    src: "/hero-badges/google-certified-level-2-wide.png",
    alt: "Google for Education Certified Educator Level 2 badge"
  },
  {
    src: "/hero-badges/gemini-certified-educator-wide.png",
    alt: "Gemini Certified Educator badge"
  }
];

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
      <Header />

      <section id="home" className="relative pt-16">
        <div className="section-shell relative">
          <div className="absolute inset-x-0 top-16 -z-10 h-[440px] bg-[radial-gradient(circle,rgba(126,200,245,0.16),transparent_62%)] blur-3xl" />

          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="pt-8">
              <p className="eyebrow">{heroLabel}</p>
              <p className="mt-5 text-[34px] font-extrabold tracking-[-0.045em] text-white md:text-[46px] lg:text-[56px]">
                {siteMeta.name}
              </p>
              <h1 className="display-type mt-5 max-w-4xl text-[40px] text-white sm:text-[52px] md:text-[66px] lg:text-[74px]">
                {heroTitle[0]}
                <span className="mt-2 block text-[var(--color-accent)]">{heroTitle[1]}</span>
              </h1>
              <p className="hero-role mt-8 max-w-3xl text-[21px] text-[var(--color-accent)] md:text-[26px]">
                {siteMeta.tagline}
              </p>
              <p className="mt-6 max-w-2xl text-[17px] leading-[1.85] text-[var(--color-body)] md:text-[19px]">
                {siteMeta.intro}
              </p>
            </div>

            <div className="grid gap-6">
              <div className="soft-panel rounded-[32px] p-7 md:p-8">
                <p className="eyebrow">Core Differentiator</p>
                <h2 className="mt-5 text-[28px] font-extrabold tracking-[-0.03em] text-white md:text-[34px]">
                  구글 공인 교육 전문가의 기업·기관 맞춤 설계
                </h2>
                <p className="mt-4 max-w-3xl text-[16px] leading-[1.8] text-[var(--color-body)] md:text-[17px]">
                  Google Workspace 협업 도구와 생성형 AI 교육을 기업·기관 목적에 맞춰 실습형으로 설계합니다.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {heroBadgeImages.map((badge) => (
                    <div key={badge.src} className="overflow-hidden rounded-[18px] border border-[var(--color-line)] bg-white p-2.5">
                      <div className="relative aspect-[2.65/1]">
                        <Image src={badge.src} alt={badge.alt} fill sizes="(max-width: 768px) 100vw, 220px" className="object-contain" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {heroBadges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-[var(--color-line)] bg-[rgba(126,200,245,0.06)] px-4 py-2 text-sm font-semibold text-[var(--color-body)]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={contactMailto}>교육 문의하기</ButtonLink>
                  <ButtonLink href="#programs" variant="secondary">
                    교육 프로그램 보기
                  </ButtonLink>
                </div>
              </div>

              <div className="soft-panel rounded-[32px] p-7 md:p-8">
                <p className="eyebrow">Education Design Strength</p>
                <h2 className="mt-5 text-[28px] font-extrabold tracking-[-0.03em] text-white md:text-[34px]">
                  교육 설계 강점
                </h2>
                <p className="mt-4 max-w-3xl text-[16px] leading-[1.8] text-[var(--color-body)] md:text-[17px]">
                  비전공자 친화형 설명과 맞춤형 설계, 결과물 중심 운영을 따로 정리했습니다.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {strengths.map((strength) => (
                    <span
                      key={strength.title}
                      className="rounded-full border border-[var(--color-line)] bg-[rgba(255,255,255,0.03)] px-4 py-2 text-sm font-semibold text-[var(--color-body)]"
                    >
                      {strength.title}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/education-design-strength">강점 페이지 보기</ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="programs">
        <div className="section-shell">
          <div className="max-w-3xl">
            <p className="eyebrow">Programs</p>
            <h2 className="display-type mt-5 text-[36px] text-white sm:text-[44px] md:text-[56px]">교육 프로그램</h2>
            <p className="mt-5 max-w-3xl text-[17px] leading-[1.8] text-[var(--color-body)] md:text-[19px]">
              조직의 목적, 대상, 업무 환경에 맞춰 실습 중심 교육을 설계합니다.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {lecturePrograms.map((program) => (
              <article
                key={program.title}
                className="card-panel flex h-full flex-col rounded-[28px] p-7 transition duration-300 hover:-translate-y-1 hover:border-[rgba(126,200,245,0.75)]"
              >
                <div className="inline-flex w-fit rounded-full border border-[var(--color-line)] bg-[rgba(126,200,245,0.08)] px-3 py-2 text-xs font-bold tracking-[0.12em] text-[var(--color-accent)]">
                  {program.label}
                </div>
                <h3 className="mt-6 text-[30px] font-extrabold leading-[1.28] tracking-[-0.03em] text-white">
                  {program.title}
                </h3>
                <p className="mt-5 text-[17px] leading-[1.8] text-[var(--color-body)]">{program.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="design">
        <div className="section-shell">
          <div className="max-w-4xl">
            <p className="eyebrow">Education Design</p>
            <h2 className="display-type mt-5 text-[36px] text-white sm:text-[44px] md:text-[56px]">교육 과제 설계</h2>
            <p className="mt-5 max-w-3xl text-[17px] leading-[1.8] text-[var(--color-body)] md:text-[19px]">
              대상자의 어려움에서 출발해 교육 내용과 산출물까지 연결합니다.
            </p>
          </div>

          <div className="mt-12 grid gap-8">
            {designTasks.map((task) => (
              <section key={task.title} className="card-panel rounded-[32px] p-7 md:p-8">
                <div className="grid gap-4">
                  <div className="rounded-[24px] border border-[var(--color-line)] px-5 py-5">
                    <p className="text-sm font-bold tracking-[0.16em] text-[var(--color-accent)]">{task.id}</p>
                    <h3 className="mt-3 text-[30px] font-extrabold leading-[1.25] tracking-[-0.03em] text-white">
                      {task.title}
                    </h3>
                  </div>
                </div>

                <div className="mt-6 grid gap-5 lg:grid-cols-3">
                  {[
                    { title: "교육 내용", items: task.content },
                    { title: "대상자의 어려움", items: task.painPoints },
                    { title: "교육 산출물", items: task.outputs }
                  ].map((block) => (
                    <div
                      key={block.title}
                      className="rounded-[26px] border border-[var(--color-line)] bg-[rgba(255,255,255,0.02)] p-6"
                    >
                      <h4 className="text-[22px] font-extrabold tracking-[-0.02em] text-[var(--color-accent)]">
                        {block.title}
                      </h4>
                      <ul className="mt-5 grid gap-3">
                        {block.items.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-[16px] leading-[1.8] text-[var(--color-body)]">
                            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section id="experience">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="eyebrow">Experience</p>
              <h2 className="display-type mt-5 text-[36px] text-white sm:text-[44px] md:text-[56px]">운영 사례</h2>
              <p className="mt-5 max-w-md text-[17px] leading-[1.8] text-[var(--color-body)] md:text-[19px]">
                2021년부터 이어온 현장 중심 AI·DX 교육 운영 경험입니다.
              </p>
              <div className="mt-8 overflow-hidden rounded-[32px] border border-[var(--color-line)]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={sectionImages.experience.src}
                    alt={sectionImages.experience.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 32vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="overflow-hidden rounded-[24px] border border-[var(--color-line)]">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={sectionImages.heinstein.src}
                      alt={sectionImages.heinstein.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 16vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="overflow-hidden rounded-[24px] border border-[var(--color-line)]">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={sectionImages.classroom.src}
                      alt={sectionImages.classroom.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 16vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            <ExperienceList items={experienceItems} />
          </div>
        </div>
      </section>

      <section id="outcomes">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.64fr_1.36fr] lg:items-start">
            <div>
              <p className="eyebrow">Outcomes</p>
              <h2 className="display-type mt-5 text-[36px] text-white sm:text-[44px] md:text-[56px]">교육 산출물</h2>
              <p className="mt-5 max-w-md text-[17px] leading-[1.8] text-[var(--color-body)] md:text-[19px]">
                교육 후 바로 활용할 수 있는 문서, 콘텐츠, 체크리스트, 프로젝트 결과물을 남깁니다.
              </p>
            </div>

            <div className="card-panel rounded-[28px] p-5 md:p-6">
              <div className="grid gap-x-8 md:grid-cols-2">
                {outcomes.map((outcome) => (
                  <div
                    key={outcome}
                    className="flex items-start gap-3 border-b border-white/10 py-4 text-[17px] font-semibold leading-[1.7] tracking-[-0.01em] text-white md:text-[18px]"
                  >
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="trust" className="bg-[linear-gradient(180deg,#102033_0%,#14243a_100%)]">
        <div className="section-shell pb-[120px]">
          <div className="grid gap-10 lg:grid-cols-[0.84fr_1.16fr]">
            <div>
              <p className="eyebrow">Trust</p>
              <h2 className="display-type mt-5 text-[36px] text-white sm:text-[44px] md:text-[56px]">
                후기와 자격으로 확인하는 신뢰
              </h2>

              <div className="mt-8 rounded-[30px] border border-[var(--color-line)] bg-[rgba(255,255,255,0.05)] p-7">
                <p className="text-sm font-bold tracking-[0.16em] text-[var(--color-accent)]">만족도 평가</p>
                <strong className="mt-4 block text-[64px] font-extrabold tracking-[-0.05em] text-white">96.5점</strong>
                <p className="mt-4 max-w-md text-[17px] leading-[1.8] text-[var(--color-body)]">
                  100점 기준 매우만족. 실무 연결성과 설명의 명확성 평가가 높았습니다.
                </p>
              </div>

              <div className="mt-6 grid gap-3">
                {trustHighlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-start gap-3 rounded-[20px] border border-[var(--color-line)] bg-[rgba(255,255,255,0.04)] px-4 py-4 text-[17px] leading-[1.8] text-[var(--color-body)]"
                  >
                    <BadgeCheck size={18} className="mt-1 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6">
              <div className="grid gap-4 md:grid-cols-2">
                {testimonials.map((testimonial) => (
                  <blockquote key={testimonial} className="card-panel rounded-[24px] p-5">
                    <Quote size={20} className="text-[var(--color-accent)]" aria-hidden="true" />
                    <p className="mt-4 text-[17px] leading-[1.8] text-[var(--color-body)]">{testimonial}</p>
                  </blockquote>
                ))}
              </div>

              <div className="card-panel rounded-[30px] p-6">
                <div className="flex items-center gap-3">
                  <GraduationCap className="text-[var(--color-accent)]" size={24} aria-hidden="true" />
                  <h3 className="text-[28px] font-extrabold tracking-[-0.025em] text-white">보유 자격 및 전문성</h3>
                </div>
                <div className="mt-5">
                  <CertificateList items={certificates} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[var(--color-cta)]">
        <div className="section-shell pb-[120px]">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="eyebrow !text-[var(--color-navy)]">Contact</p>
              <h2 className="display-type mt-5 text-[38px] text-[var(--color-navy)] sm:text-[46px] md:text-[62px]">
                언제든지
                <br />
                교육 문의 주세요
              </h2>
              <p className="mt-6 max-w-xl text-[18px] leading-[1.8] text-[rgba(16,32,51,0.82)]">
                교육 주제와 희망 일정만 보내 주셔도 빠르게 확인해 답변드립니다.
              </p>
            </div>

            <div className="rounded-[32px] bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.16)] md:p-8">
              <p className="text-sm font-bold tracking-[0.18em] text-[var(--color-navy)]">DIRECT CONTACT</p>
              <h3 className="mt-4 break-all text-[30px] font-extrabold tracking-[-0.03em] text-[var(--color-navy)] md:text-[36px]">
                {siteMeta.email}
              </h3>
              <p className="mt-5 text-[16px] leading-[1.8] text-[rgba(16,32,51,0.72)]">
                이름, 소속, 연락처, 교육 주제, 희망 일정을 함께 보내주시면 더 빠르게 답변드릴 수 있습니다.
              </p>
              <a
                href={contactMailto}
                className="focus-ring mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-[var(--color-navy)] px-6 text-[16px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#142b45]"
              >
                <Mail size={16} className="mr-2" aria-hidden="true" />
                메일 보내기
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
