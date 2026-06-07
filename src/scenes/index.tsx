// src/scenes/index.tsx
// All 9 scenes for the Nimbly investor demo video

import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { COLORS, FONTS, SCENE_DURATIONS } from "../theme";
import {
  useFadeIn, useSlideUp, useCountUp, staggerDelay, ease
} from "../animations";
import {
  NimblyLogo, SectionLabel, Headline, LiveBadge,
  StatCard, FeatureCard, Pill, ProgressBar, SceneBg, SceneFade, GlowCircle,
} from "../components";

// ══════════════════════════════════════════════════════════════════════════════
// SCENE 1 — COVER
// ══════════════════════════════════════════════════════════════════════════════
export const SceneCover: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = SCENE_DURATIONS.cover;

  const taglineOpacity = useFadeIn(35, 25);
  const taglineY = useSlideUp(35, 30, 20);
  const pillsOpacity = useFadeIn(60, 20);

  // Animated grid lines in background
  const gridOpacity = interpolate(frame, [0, 40], [0, 0.06], { extrapolateRight: "clamp" });

  return (
    <SceneFade totalFrames={dur}>
      <SceneBg>
        {/* Grid background */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(rgba(255,45,85,${gridOpacity}) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,45,85,${gridOpacity}) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }} />

        {/* Left accent bar */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 8,
          background: COLORS.red,
          opacity: useFadeIn(0, 20),
        }} />

        {/* Glow behind logo */}
        <GlowCircle size={600} color={COLORS.red} x={400} y={520} opacity={0.12} delay={10} />
        <GlowCircle size={300} color={COLORS.ai} x={200} y={350} opacity={0.08} delay={20} />

        {/* Main content */}
        <div style={{ position: "absolute", left: 100, top: 160 }}>
          <NimblyLogo size={140} delay={5} />

          <div style={{
            fontFamily: FONTS.body,
            fontSize: 28,
            color: COLORS.muted,
            lineHeight: 1.5,
            marginTop: 28,
            maxWidth: 600,
            opacity: taglineOpacity,
            transform: `translateY(${taglineY}px)`,
          }}>
            The World's First Live Shopping Platform<br />
            Merging Real Sellers with AI Avatar Sellers
          </div>

          <div style={{
            display: "flex", gap: 16, marginTop: 48,
            opacity: pillsOpacity,
          }}>
            {[
              { text: "🔴 LIVE 24/7", color: COLORS.red },
              { text: "🤖 AI AVATAR", color: COLORS.ai },
              { text: "🧠 LEARNS YOUR TASTE", color: COLORS.gold },
            ].map((p, i) => (
              <div key={i} style={{
                background: p.color + "22",
                border: `1px solid ${p.color}55`,
                borderRadius: 40,
                padding: "10px 24px",
                fontFamily: FONTS.mono,
                fontSize: 16,
                color: p.color,
                letterSpacing: 2,
              }}>{p.text}</div>
            ))}
          </div>
        </div>

        {/* Right side — feature cards */}
        <div style={{
          position: "absolute", right: 100, top: 120,
          display: "flex", flexDirection: "column", gap: 20,
        }}>
          {[
            { icon: "🔴", title: "Human Live Selling",   sub: "Real creators, live streams, real-time sales" },
            { icon: "🤖", title: "AI Avatar Seller",     sub: "Sells 24/7 — even while you sleep" },
            { icon: "✨", title: "Buyer Intelligence",   sub: "Learns every shopper's taste in real time" },
            { icon: "🌐", title: "Social Commerce Feed", sub: "Share, discover, buy — all in one place" },
          ].map((f, i) => {
            const opacity = useFadeIn(50 + i * 12, 20);
            const tx = interpolate(frame, [50 + i*12, 75 + i*12], [40, 0], {
              extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.out
            });
            return (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 20,
                background: COLORS.bg2,
                border: `1px solid ${COLORS.muted2}`,
                borderRadius: 14,
                padding: "20px 28px",
                width: 480,
                opacity,
                transform: `translateX(${tx}px)`,
              }}>
                <span style={{ fontSize: 36 }}>{f.icon}</span>
                <div>
                  <div style={{ fontFamily: FONTS.display, fontSize: 20, color: COLORS.white, letterSpacing: 1 }}>{f.title}</div>
                  <div style={{ fontFamily: FONTS.body, fontSize: 15, color: COLORS.muted, marginTop: 4 }}>{f.sub}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom */}
        <div style={{
          position: "absolute", bottom: 48, left: 100,
          fontFamily: FONTS.mono, fontSize: 16,
          color: COLORS.muted2, letterSpacing: 3,
          opacity: useFadeIn(80, 20),
        }}>
          SEED ROUND 2025 · CONFIDENTIAL
        </div>
      </SceneBg>
    </SceneFade>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// SCENE 2 — THE PROBLEM
// ══════════════════════════════════════════════════════════════════════════════
export const SceneProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = SCENE_DURATIONS.problem;

  const problems = [
    { icon: "😴", stat: "16+ HRS",   label: "Sellers offline daily",       desc: "Revenue stops when creators sleep. Every platform goes dark.", color: COLORS.red },
    { icon: "🤖", stat: "ZERO",      label: "AI-native live platforms",     desc: "TikTok, Amazon, Whatnot bolt AI on top. No one built AI-first.", color: COLORS.ai },
    { icon: "📦", stat: "1-SIZE",    label: "Fits all — fits nobody",       desc: "Every viewer sees identical products regardless of their taste.", color: COLORS.gold },
    { icon: "🔇", stat: "SILENT",    label: "Buying is a solo act",         desc: "No social layer. No sharing. No community buying flywheel.", color: COLORS.green },
  ];

  return (
    <SceneFade totalFrames={dur}>
      <SceneBg>
        <GlowCircle size={700} color={COLORS.red} x={960} y={540} opacity={0.05} delay={0} />

        <div style={{ position: "absolute", left: 100, top: 80 }}>
          <SectionLabel text="THE PROBLEM" delay={5} />
          <Headline text="Live shopping is broken" size={96} delay={10} />
          <Headline text="for sellers." size={96} delay={18} color={COLORS.red} />
        </div>

        <div style={{
          position: "absolute",
          bottom: 80, left: 100, right: 100,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 1fr",
          gap: 24,
        }}>
          {problems.map((p, i) => {
            const opacity = useFadeIn(40 + i * 18, 25);
            const ty = useSlideUp(40 + i * 18, 25);
            return (
              <div key={i} style={{
                background: COLORS.bg2,
                border: `1px solid ${COLORS.muted2}`,
                borderRadius: 18,
                padding: "32px 28px",
                opacity,
                transform: `translateY(${ty}px)`,
                borderTop: `3px solid ${p.color}`,
              }}>
                <div style={{ fontSize: 42, marginBottom: 12 }}>{p.icon}</div>
                <div style={{
                  fontFamily: FONTS.display,
                  fontSize: 34,
                  color: p.color,
                  letterSpacing: 2,
                  marginBottom: 8,
                }}>{p.stat}</div>
                <div style={{
                  fontFamily: FONTS.display,
                  fontSize: 17,
                  color: COLORS.white,
                  marginBottom: 10,
                  letterSpacing: 0.5,
                }}>{p.label}</div>
                <div style={{
                  fontFamily: FONTS.body,
                  fontSize: 15,
                  color: COLORS.muted,
                  lineHeight: 1.5,
                }}>{p.desc}</div>
              </div>
            );
          })}
        </div>
      </SceneBg>
    </SceneFade>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// SCENE 3 — THE SOLUTION
// ══════════════════════════════════════════════════════════════════════════════
export const SceneSolution: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = SCENE_DURATIONS.solution;

  const toggleProgress = interpolate(frame, [60, 100], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.inOut
  });
  const isAI = toggleProgress > 0.5;

  return (
    <SceneFade totalFrames={dur}>
      <SceneBg>
        <GlowCircle size={400} color={COLORS.red} x={480} y={500} opacity={0.12} delay={10} />
        <GlowCircle size={400} color={COLORS.ai} x={1440} y={500} opacity={0.12} delay={70} />

        <div style={{ position: "absolute", left: 100, top: 80 }}>
          <SectionLabel text="THE SOLUTION" delay={5} />
          <Headline text="Your store is always open." size={80} delay={10} />
        </div>

        {/* Two-panel layout */}
        <div style={{
          position: "absolute",
          top: 220, left: 80, right: 80,
          display: "flex", gap: 24,
          height: 680,
        }}>
          {/* Human panel */}
          <div style={{
            flex: 1,
            background: "#1A0A0F",
            border: `2px solid ${interpolate(toggleProgress, [0,1], [255, 100], {}).toString() === "255" ? COLORS.red : COLORS.muted2}`,
            borderColor: COLORS.red,
            borderRadius: 20,
            overflow: "hidden",
            opacity: useFadeIn(15, 20),
          }}>
            <div style={{
              background: COLORS.red,
              padding: "16px 28px",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "white", opacity: Math.sin(frame * 0.15) * 0.5 + 0.5 }} />
              <span style={{ fontFamily: FONTS.display, fontSize: 20, letterSpacing: 3, color: "white" }}>HUMAN LIVE</span>
            </div>
            <div style={{ padding: "32px 28px" }}>
              <div style={{ fontSize: 64, marginBottom: 20 }}>🎥</div>
              <div style={{ fontFamily: FONTS.display, fontSize: 26, color: COLORS.white, marginBottom: 20 }}>
                Creator streams live
              </div>
              {["Real-time chat + emoji reactions","Deal countdown timers","One-tap product purchase","Floating emoji reactions","Buyer intelligence tracking"].map((f, i) => {
                const op = useFadeIn(25 + i * 8, 15);
                return (
                  <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12, opacity: op }}>
                    <span style={{ color: COLORS.red, fontFamily: FONTS.mono, fontSize: 14 }}>→</span>
                    <span style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.muted }}>{f}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Plus sign */}
          <div style={{
            width: 60, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: FONTS.display, fontSize: 48, color: COLORS.muted2,
            opacity: useFadeIn(40, 20),
          }}>+</div>

          {/* AI panel */}
          <div style={{
            flex: 1,
            background: "#0F0A1A",
            border: `2px solid ${COLORS.ai}`,
            borderRadius: 20,
            overflow: "hidden",
            opacity: useFadeIn(25, 20),
          }}>
            <div style={{
              background: "linear-gradient(90deg,#7C3AED,#A78BFA)",
              padding: "16px 28px",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "white", opacity: Math.sin(frame * 0.15 + 1) * 0.5 + 0.5 }} />
              <span style={{ fontFamily: FONTS.display, fontSize: 20, letterSpacing: 3, color: "white" }}>AI AVATAR SELLER</span>
            </div>
            <div style={{ padding: "32px 28px" }}>
              <div style={{ fontSize: 64, marginBottom: 20 }}>🤖</div>
              <div style={{ fontFamily: FONTS.display, fontSize: 26, color: COLORS.white, marginBottom: 20 }}>
                AI clone sells for you
              </div>
              {["Activates when you go offline","4 personas: Bold, Luxe, Hype, Refined","Answers viewer questions live (Claude AI)","Trained on your brand voice","Runs on your schedule, 24/7"].map((f, i) => {
                const op = useFadeIn(35 + i * 8, 15);
                return (
                  <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12, opacity: op }}>
                    <span style={{ color: COLORS.ai, fontFamily: FONTS.mono, fontSize: 14 }}>→</span>
                    <span style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.muted }}>{f}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom callout */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          background: "#1A1A1A",
          borderTop: `1px solid ${COLORS.muted2}`,
          padding: "20px 80px",
          display: "flex", alignItems: "center", justifyContent: "center",
          gap: 20,
          opacity: useFadeIn(80, 20),
        }}>
          <span style={{ fontFamily: FONTS.display, fontSize: 24, color: COLORS.gold, letterSpacing: 2 }}>
            RESULT:
          </span>
          <span style={{ fontFamily: FONTS.body, fontSize: 20, color: COLORS.white }}>
            Sellers earn revenue 24 hours a day, 7 days a week — even while sleeping.
          </span>
        </div>
      </SceneBg>
    </SceneFade>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// SCENE 4 — AI AVATAR
// ══════════════════════════════════════════════════════════════════════════════
export const SceneAIAvatar: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = SCENE_DURATIONS.aiAvatar;
  const { fps } = useVideoConfig();

  // Orbit animation for particles around avatar
  const orbitAngle = (frame / fps) * 360 * 0.4;

  // Pulsing glow
  const glowScale = 1 + Math.sin(frame * 0.1) * 0.05;

  return (
    <SceneFade totalFrames={dur}>
      <SceneBg gradient="radial-gradient(ellipse at 50% 50%, #0F0A1A 0%, #080808 70%)">

        <div style={{ position: "absolute", left: 100, top: 80 }}>
          <SectionLabel text="AI AVATAR SELLER" delay={5} color={COLORS.ai} />
          <Headline text="Your clone." size={100} delay={10} />
          <Headline text="Always selling." size={100} delay={18} color={COLORS.ai} />
        </div>

        {/* Central avatar visualization */}
        <div style={{
          position: "absolute",
          right: 120, top: 100,
          width: 700, height: 700,
          display: "flex", alignItems: "center", justifyContent: "center",
          opacity: useFadeIn(20, 30),
        }}>
          {/* Outer ring */}
          <div style={{
            position: "absolute",
            width: 480, height: 480,
            borderRadius: "50%",
            border: `1px solid ${COLORS.ai}33`,
          }} />
          {/* Orbiting dot */}
          <div style={{
            position: "absolute",
            width: 16, height: 16,
            borderRadius: "50%",
            background: COLORS.ai,
            boxShadow: `0 0 20px ${COLORS.ai}`,
            left: 350 + Math.cos(orbitAngle * Math.PI / 180) * 240 - 8,
            top: 350 + Math.sin(orbitAngle * Math.PI / 180) * 240 - 8,
          }} />
          {/* Inner ring */}
          <div style={{
            position: "absolute",
            width: 320, height: 320,
            borderRadius: "50%",
            border: `1px solid ${COLORS.ai}22`,
          }} />
          {/* Second orbit dot */}
          <div style={{
            position: "absolute",
            width: 10, height: 10,
            borderRadius: "50%",
            background: COLORS.red,
            boxShadow: `0 0 14px ${COLORS.red}`,
            left: 350 + Math.cos(-orbitAngle * 1.5 * Math.PI / 180) * 160 - 5,
            top: 350 + Math.sin(-orbitAngle * 1.5 * Math.PI / 180) * 160 - 5,
          }} />
          {/* Avatar core */}
          <div style={{
            position: "absolute",
            width: 180, height: 180,
            borderRadius: "50%",
            background: `radial-gradient(circle at 35% 35%, ${COLORS.ai}66, ${COLORS.ai}11)`,
            border: `2px solid ${COLORS.ai}88`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 72,
            transform: `scale(${glowScale})`,
            boxShadow: `0 0 60px ${COLORS.ai}44`,
          }}>⚡</div>
        </div>

        {/* Left stats */}
        <div style={{
          position: "absolute",
          left: 100, top: 360,
          display: "flex", flexDirection: "column", gap: 20,
        }}>
          {[
            { v: "24/7",   l: "ALWAYS LIVE",        c: COLORS.ai,   d: 40 },
            { v: "60%",    l: "OF CREATOR REVENUE",  c: COLORS.gold, d: 55 },
            { v: "99.2%",  l: "AVATAR UPTIME",       c: COLORS.green,d: 70 },
            { v: "4",      l: "AI PERSONAS",         c: COLORS.red,  d: 85 },
          ].map((s, i) => {
            const op = useFadeIn(s.d, 20);
            const tx = interpolate(frame, [s.d, s.d + 20], [-30, 0], {
              extrapolateLeft:"clamp", extrapolateRight:"clamp", easing:ease.out
            });
            return (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 20,
                background: COLORS.bg2,
                border: `1px solid ${COLORS.muted2}`,
                borderLeft: `4px solid ${s.c}`,
                borderRadius: 12,
                padding: "18px 24px",
                width: 360,
                opacity: op,
                transform: `translateX(${tx}px)`,
              }}>
                <div style={{ fontFamily: FONTS.display, fontSize: 36, color: s.c, width: 100 }}>{s.v}</div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.muted, letterSpacing: 1 }}>{s.l}</div>
              </div>
            );
          })}
        </div>

        {/* AI SELLER ACTIVE badge */}
        <div style={{
          position: "absolute",
          right: 120, bottom: 100,
          opacity: useFadeIn(60, 20),
        }}>
          <LiveBadge isAI delay={60} />
        </div>
      </SceneBg>
    </SceneFade>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// SCENE 5 — BUYER INTELLIGENCE
// ══════════════════════════════════════════════════════════════════════════════
export const SceneBuyerIntel: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = SCENE_DURATIONS.buyerIntel;

  // Animate the learning bar filling up
  const learnProgress = interpolate(frame, [50, 130], [0, 78], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.out
  });

  return (
    <SceneFade totalFrames={dur}>
      <SceneBg>
        <GlowCircle size={600} color={COLORS.ai} x={1400} y={300} opacity={0.08} delay={10} />

        <div style={{ position: "absolute", left: 100, top: 80 }}>
          <SectionLabel text="BUYER INTELLIGENCE" delay={5} color={COLORS.ai} />
          <Headline text="Nimbly learns you." size={92} delay={10} />
          <div style={{
            fontFamily: FONTS.body, fontSize: 24, color: COLORS.muted,
            marginTop: 16, maxWidth: 560, lineHeight: 1.5,
            opacity: useFadeIn(25, 20),
          }}>
            Every like, dislike, view, and purchase teaches the platform your taste.
          </div>
        </div>

        {/* Signal visualization */}
        <div style={{
          position: "absolute",
          left: 100, top: 360,
          display: "flex", flexDirection: "column", gap: 16,
          opacity: useFadeIn(35, 20),
        }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.muted, letterSpacing: 2, marginBottom: 8 }}>
            SIGNALS NIMBLY LEARNS
          </div>
          {[
            { action: "👍  LIKED",     weight: "+3", color: COLORS.green,  example: "Vintage Leather Jacket" },
            { action: "👎  DISLIKED",  weight: "−3", color: COLORS.red2,   example: "Minimalist Basics" },
            { action: "🛍️  PURCHASED", weight: "+5", color: COLORS.gold,   example: "Platform Boots · $129" },
            { action: "👁️  VIEWED",    weight: "+1", color: COLORS.ai,     example: "Silk Slip Dress" },
          ].map((s, i) => {
            const op = useFadeIn(40 + i * 10, 18);
            return (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 20,
                background: COLORS.bg2,
                border: `1px solid ${COLORS.muted2}`,
                borderRadius: 12,
                padding: "14px 20px",
                width: 500,
                opacity: op,
              }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 15, color: COLORS.muted, width: 130 }}>{s.action}</span>
                <span style={{ fontFamily: FONTS.display, fontSize: 22, color: s.color, width: 50 }}>{s.weight}</span>
                <span style={{ fontFamily: FONTS.body, fontSize: 15, color: COLORS.muted }}>{s.example}</span>
              </div>
            );
          })}
        </div>

        {/* Right: learning profile visualization */}
        <div style={{
          position: "absolute",
          right: 100, top: 160,
          width: 580,
          opacity: useFadeIn(45, 20),
        }}>
          <div style={{
            background: COLORS.bg2,
            border: `1px solid ${COLORS.ai}44`,
            borderRadius: 20,
            padding: "36px",
          }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.ai, letterSpacing: 2, marginBottom: 20 }}>
              🧠 YOUR TASTE PROFILE
            </div>

            {/* Style badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 12,
              background: "#0F0A1A",
              border: `1px solid ${COLORS.ai}55`,
              borderRadius: 40,
              padding: "10px 20px",
              marginBottom: 28,
            }}>
              <span style={{ fontSize: 22 }}>✨</span>
              <div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: COLORS.ai, letterSpacing: 1 }}>YOUR AESTHETIC</div>
                <div style={{
                  fontFamily: FONTS.display, fontSize: 22, letterSpacing: 2,
                  background: `linear-gradient(90deg,${COLORS.ai},#fff)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>DARK STREET LUXE</div>
              </div>
            </div>

            {/* Category scores */}
            {[
              { cat: "Outerwear",   score: 85, color: COLORS.red },
              { cat: "Footwear",    score: 72, color: COLORS.ai },
              { cat: "Jewelry",     score: 60, color: COLORS.gold },
              { cat: "Accessories", score: 45, color: COLORS.green },
            ].map((c, i) => {
              const pct = interpolate(frame, [55 + i*8, 95 + i*8], [0, c.score], {
                extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.out
              });
              return (
                <div key={i} style={{ marginBottom: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontFamily: FONTS.body, fontSize: 15, color: COLORS.white }}>{c.cat}</span>
                    <span style={{ fontFamily: FONTS.mono, fontSize: 13, color: c.color }}>{Math.round(pct)}</span>
                  </div>
                  <div style={{ height: 6, background: COLORS.muted2, borderRadius: 3, overflow: "hidden" }}>
                    <div style={{
                      width: `${pct}%`, height: "100%",
                      background: `linear-gradient(90deg,${c.color},${c.color}88)`,
                      borderRadius: 3,
                    }} />
                  </div>
                </div>
              );
            })}

            <div style={{
              marginTop: 24,
              fontFamily: FONTS.body, fontSize: 15, color: COLORS.muted, lineHeight: 1.5,
              borderTop: `1px solid ${COLORS.muted2}`, paddingTop: 20,
            }}>
              🤖 "You love bold statement pieces with an edgy edge — next time I'll show you the Chain Necklace and new Moto Jacket before anything else."
            </div>
          </div>
        </div>
      </SceneBg>
    </SceneFade>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// SCENE 6 — SOCIAL FEED
// ══════════════════════════════════════════════════════════════════════════════
export const SceneSocialFeed: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = SCENE_DURATIONS.socialFeed;

  const posts = [
    { user: "@jade_k",       avatar: "🌸", type: "🛍️ PURCHASED", product: "Vintage Leather Jacket", price: "$189", likes: 84,  color: COLORS.gold },
    { user: "@zara.styles",  avatar: "⚡", type: "🏷️ NEW LISTING", product: "Platform Boots — Limited!",price: "$129", likes: 211, color: COLORS.red, live: true },
    { user: "@taylxr",       avatar: "💜", type: "💭 WISHLIST",   product: "Silk Slip Dress · size?", price: "$89",  likes: 47,  color: COLORS.ai },
  ];

  return (
    <SceneFade totalFrames={dur}>
      <SceneBg>
        <GlowCircle size={500} color={COLORS.green} x={200} y={800} opacity={0.07} delay={5} />

        <div style={{ position: "absolute", left: 100, top: 80 }}>
          <SectionLabel text="SOCIAL FEED" delay={5} color={COLORS.green} />
          <Headline text="Buy. Share. Discover." size={92} delay={10} />
          <div style={{
            fontFamily: FONTS.body, fontSize: 22, color: COLORS.muted,
            marginTop: 16, maxWidth: 540, lineHeight: 1.5,
            opacity: useFadeIn(25, 20),
          }}>
            Every buyer is a micro-marketer.<br />Every seller post is a shoppable ad.
          </div>
        </div>

        {/* Feed posts */}
        <div style={{
          position: "absolute",
          right: 100, top: 100,
          display: "flex", flexDirection: "column", gap: 20,
          width: 580,
        }}>
          {posts.map((p, i) => {
            const op = useFadeIn(30 + i * 20, 22);
            const tx = interpolate(frame, [30 + i*20, 55 + i*20], [50, 0], {
              extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.out
            });
            return (
              <div key={i} style={{
                background: COLORS.bg2,
                border: `1px solid ${COLORS.muted2}`,
                borderRadius: 18,
                padding: "22px 24px",
                opacity: op,
                transform: `translateX(${tx}px)`,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: "50%",
                    background: p.color + "22",
                    border: `1.5px solid ${p.color}55`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22,
                  }}>{p.avatar}</div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontFamily: FONTS.display, fontSize: 17, color: COLORS.white }}>{p.user}</span>
                      {p.live && (
                        <span style={{
                          background: COLORS.red, color: "white",
                          fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 2,
                          padding: "2px 8px", borderRadius: 4,
                        }}>LIVE</span>
                      )}
                    </div>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: p.color, letterSpacing: 1, marginTop: 2 }}>{p.type}</div>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div>
                    <div style={{ fontFamily: FONTS.display, fontSize: 18, color: COLORS.white }}>{p.product}</div>
                    <div style={{ fontFamily: FONTS.display, fontSize: 22, color: COLORS.red, marginTop: 4 }}>{p.price}</div>
                  </div>
                  <div style={{
                    background: COLORS.red,
                    color: "white",
                    fontFamily: FONTS.display,
                    fontSize: 16, letterSpacing: 2,
                    padding: "10px 20px", borderRadius: 10,
                    cursor: "pointer",
                  }}>BUY</div>
                </div>
                <div style={{ display: "flex", gap: 20, paddingTop: 12, borderTop: `1px solid ${COLORS.muted2}` }}>
                  <span style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.muted }}>❤️ {p.likes}</span>
                  <span style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.muted }}>💬 12</span>
                  <span style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.muted }}>↗️ Share</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Left highlights */}
        <div style={{
          position: "absolute",
          left: 100, top: 400,
          display: "flex", flexDirection: "column", gap: 16,
          opacity: useFadeIn(50, 20),
        }}>
          {[
            "🛍️  Buyers share purchases — organic social proof",
            "🏷️  Sellers post drops — direct shoppable content",
            "💭  Wishlists spark conversations + conversions",
            "👥  Follow favorite sellers + buyers",
            "✨  AI writes your caption in one tap",
          ].map((item, i) => (
            <div key={i} style={{
              fontFamily: FONTS.body, fontSize: 18,
              color: i === 0 ? COLORS.white : COLORS.muted,
              display: "flex", gap: 16, alignItems: "flex-start",
              opacity: useFadeIn(55 + i * 8, 15),
            }}>{item}</div>
          ))}
        </div>
      </SceneBg>
    </SceneFade>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// SCENE 7 — MARKET OPPORTUNITY
// ══════════════════════════════════════════════════════════════════════════════
export const SceneMarket: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = SCENE_DURATIONS.market;

  // Animate circle scales
  const tamScale = interpolate(frame, [20, 60], [0, 1], { extrapolateLeft:"clamp", extrapolateRight:"clamp", easing: ease.out });
  const samScale = interpolate(frame, [40, 75], [0, 1], { extrapolateLeft:"clamp", extrapolateRight:"clamp", easing: ease.out });
  const somScale = interpolate(frame, [60, 90], [0, 1], { extrapolateLeft:"clamp", extrapolateRight:"clamp", easing: ease.out });

  return (
    <SceneFade totalFrames={dur}>
      <SceneBg>
        <div style={{ position: "absolute", left: 100, top: 80 }}>
          <SectionLabel text="MARKET OPPORTUNITY" delay={5} />
          <Headline text="$680B market." size={100} delay={10} />
          <Headline text="47% annual growth." size={100} delay={18} color={COLORS.red} />
        </div>

        {/* TAM/SAM/SOM circles */}
        <div style={{
          position: "absolute",
          left: 60, top: 220,
          width: 750, height: 750,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {/* TAM */}
          <div style={{
            position: "absolute",
            width: 580 * tamScale, height: 580 * tamScale,
            borderRadius: "50%",
            border: `2px solid ${COLORS.red}66`,
            background: `${COLORS.red}08`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {tamScale > 0.8 && (
              <div style={{ position: "absolute", top: 60, fontFamily: FONTS.mono, fontSize: 14, color: COLORS.red, letterSpacing: 3 }}>TAM</div>
            )}
          </div>
          {/* SAM */}
          <div style={{
            position: "absolute",
            width: 380 * samScale, height: 380 * samScale,
            borderRadius: "50%",
            border: `2px solid ${COLORS.ai}66`,
            background: `${COLORS.ai}0A`,
            left: 180,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {samScale > 0.8 && (
              <div style={{ position: "absolute", top: 40, fontFamily: FONTS.mono, fontSize: 13, color: COLORS.ai, letterSpacing: 2 }}>SAM</div>
            )}
          </div>
          {/* SOM */}
          <div style={{
            position: "absolute",
            width: 220 * somScale, height: 220 * somScale,
            borderRadius: "50%",
            border: `2px solid ${COLORS.gold}88`,
            background: `${COLORS.gold}12`,
            left: 280,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {somScale > 0.8 && (
              <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: COLORS.gold, letterSpacing: 1 }}>SOM</div>
            )}
          </div>

          {/* Labels */}
          {tamScale > 0.9 && (
            <div style={{ position:"absolute", left:60, top:250 }}>
              <div style={{ fontFamily:FONTS.display, fontSize:38, color:COLORS.white }}>$680B</div>
              <div style={{ fontFamily:FONTS.mono, fontSize:12, color:COLORS.muted, letterSpacing:1 }}>GLOBAL LIVE COMMERCE</div>
            </div>
          )}
          {samScale > 0.9 && (
            <div style={{ position:"absolute", left:240, top:320 }}>
              <div style={{ fontFamily:FONTS.display, fontSize:30, color:COLORS.ai }}>$89B</div>
              <div style={{ fontFamily:FONTS.mono, fontSize:11, color:COLORS.muted, letterSpacing:1 }}>CREATOR-LED</div>
            </div>
          )}
          {somScale > 0.9 && (
            <div style={{ position:"absolute", left:300, top:380 }}>
              <div style={{ fontFamily:FONTS.display, fontSize:24, color:COLORS.gold }}>$4.2B</div>
              <div style={{ fontFamily:FONTS.mono, fontSize:10, color:COLORS.muted }}>Y5 TARGET</div>
            </div>
          )}
        </div>

        {/* Right stats */}
        <div style={{
          position: "absolute", right: 80, top: 200,
          display: "flex", flexDirection: "column", gap: 20,
        }}>
          {[
            { v: "$35B",   l: "US live commerce GMV (2024)", c: COLORS.red,   d: 30 },
            { v: "47%",    l: "YoY growth in live shopping", c: COLORS.ai,    d: 45 },
            { v: "500M+",  l: "Live shoppers globally",      c: COLORS.gold,  d: 60 },
            { v: "3×",     l: "Higher conversion vs static", c: COLORS.green, d: 75 },
          ].map((s, i) => {
            const op = useFadeIn(s.d, 20);
            const tx = interpolate(frame, [s.d, s.d+20], [40, 0], {
              extrapolateLeft:"clamp", extrapolateRight:"clamp", easing:ease.out
            });
            return (
              <div key={i} style={{
                background: COLORS.bg2,
                border: `1px solid ${COLORS.muted2}`,
                borderRadius: 16,
                padding: "24px 28px",
                width: 460,
                opacity: op,
                transform: `translateX(${tx}px)`,
                display: "flex", alignItems: "center", gap: 20,
              }}>
                <div style={{ fontFamily:FONTS.display, fontSize:44, color:s.c, width:140, flexShrink:0 }}>{s.v}</div>
                <div style={{ fontFamily:FONTS.body, fontSize:17, color:COLORS.muted, lineHeight:1.4 }}>{s.l}</div>
              </div>
            );
          })}
        </div>
      </SceneBg>
    </SceneFade>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// SCENE 8 — TRACTION
// ══════════════════════════════════════════════════════════════════════════════
export const SceneTraction: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = SCENE_DURATIONS.traction;

  return (
    <SceneFade totalFrames={dur}>
      <SceneBg>
        <GlowCircle size={800} color={COLORS.red} x={960} y={540} opacity={0.06} delay={0} />

        <div style={{ position: "absolute", left: 100, top: 80 }}>
          <SectionLabel text="TRACTION" delay={5} />
          <Headline text="The numbers speak." size={96} delay={10} />
        </div>

        <div style={{
          position: "absolute",
          top: 280, left: 80, right: 80,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 24,
        }}>
          {[
            { target: 847,    suffix: "",  label: "SALES IN DEMO SESSION",        color: COLORS.red,   delay: 30 },
            { target: 48230,  prefix: "$", label: "MONTHLY CREATOR REVENUE",       color: COLORS.ai,    delay: 40 },
            { target: 60,     suffix: "%", label: "AI AVATAR SHARE OF REVENUE",   color: COLORS.gold,  delay: 50 },
            { target: 99,     suffix: "%", label: "AI AVATAR UPTIME",              color: COLORS.green, delay: 60 },
            { target: 3200,   suffix: "",  label: "AVG LIVE VIEWERS",              color: COLORS.red2,  delay: 70 },
            { target: 312,    suffix: "H", label: "AVATAR HOURS RUNNING",         color: COLORS.ai,    delay: 80 },
          ].map((s, i) => {
            const val = useCountUp(s.target, s.delay, 80, frame);
            const op = useFadeIn(s.delay, 20);
            const ty = useSlideUp(s.delay, 25);
            return (
              <div key={i} style={{
                background: COLORS.bg2,
                border: `1px solid ${COLORS.muted2}`,
                borderTop: `3px solid ${s.color}`,
                borderRadius: 18,
                padding: "36px 32px",
                opacity: op,
                transform: `translateY(${ty}px)`,
              }}>
                <div style={{
                  fontFamily: FONTS.display,
                  fontSize: 60,
                  color: s.color,
                  letterSpacing: 2,
                  lineHeight: 1,
                  marginBottom: 12,
                }}>
                  {s.prefix || ""}{val.toLocaleString()}{s.suffix || ""}
                </div>
                <div style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  color: COLORS.muted,
                  letterSpacing: 2,
                }}>
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </SceneBg>
    </SceneFade>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// SCENE 9 — THE ASK
// ══════════════════════════════════════════════════════════════════════════════
export const SceneAsk: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = SCENE_DURATIONS.ask;

  return (
    <SceneFade totalFrames={dur}>
      <SceneBg gradient={`linear-gradient(135deg, #120508 0%, #080808 50%, #0A0614 100%)`}>
        {/* Left bar */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 8,
          background: COLORS.red, opacity: useFadeIn(0, 20),
        }} />

        <GlowCircle size={800} color={COLORS.red} x={400} y={540} opacity={0.1} delay={5} />
        <GlowCircle size={500} color={COLORS.ai} x={1600} y={300} opacity={0.08} delay={15} />

        <div style={{ position: "absolute", left: 100, top: 80 }}>
          <SectionLabel text="THE ASK" delay={5} />
          <Headline text="Raising $3.5M" size={96} delay={10} />
          <Headline text="Seed Round." size={96} delay={10} color={COLORS.red} />
        </div>

        {/* Use of funds */}
        <div style={{
          position: "absolute",
          left: 100, top: 340,
          width: 640,
          opacity: useFadeIn(35, 20),
        }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.muted, letterSpacing: 3, marginBottom: 24 }}>
            USE OF FUNDS
          </div>
          {[
            { label: "Engineering & AI",    pct: 40, color: COLORS.red },
            { label: "Creator Acquisition", pct: 25, color: COLORS.ai },
            { label: "Marketing & Brand",   pct: 20, color: COLORS.gold },
            { label: "Operations",          pct: 15, color: COLORS.green },
          ].map((f, i) => {
            const op = useFadeIn(45 + i * 12, 18);
            const barW = interpolate(frame, [50 + i*12, 100 + i*12], [0, f.pct], {
              extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.out
            });
            return (
              <div key={i} style={{ marginBottom: 22, opacity: op }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <span style={{ fontFamily:FONTS.body, fontSize:17, color:COLORS.white }}>{f.label}</span>
                  <span style={{ fontFamily:FONTS.display, fontSize:22, color:f.color }}>{f.pct}%</span>
                </div>
                <div style={{ height:8, background:COLORS.muted2, borderRadius:4, overflow:"hidden" }}>
                  <div style={{
                    width:`${barW}%`, height:"100%",
                    background:`linear-gradient(90deg,${f.color},${f.color}88)`,
                    borderRadius:4,
                  }}/>
                </div>
              </div>
            );
          })}
        </div>

        {/* Milestones */}
        <div style={{
          position: "absolute",
          right: 100, top: 200,
          width: 560,
          background: COLORS.bg2,
          border: `1px solid ${COLORS.muted2}`,
          borderRadius: 20,
          padding: "36px",
          opacity: useFadeIn(40, 22),
        }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.muted, letterSpacing: 3, marginBottom: 24 }}>
            18-MONTH MILESTONES
          </div>
          {[
            "Launch beta with 500 creator waitlist",
            "10,000 active buyers in 90 days",
            "$500K GMV in first 6 months",
            "Series A ready at $5M ARR",
            "Mobile apps live — iOS & Android",
            "3 major brand partnerships signed",
          ].map((m, i) => {
            const op = useFadeIn(50 + i * 10, 18);
            return (
              <div key={i} style={{
                display:"flex", gap:16, alignItems:"flex-start",
                marginBottom:18,
                opacity: op,
              }}>
                <div style={{
                  width:20, height:20, borderRadius:"50%",
                  background:COLORS.red,
                  flexShrink:0, marginTop:2,
                }}/>
                <span style={{ fontFamily:FONTS.body, fontSize:17, color:COLORS.muted, lineHeight:1.4 }}>{m}</span>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          background: "#1A0A0F",
          borderTop: `1px solid ${COLORS.red}55`,
          padding: "24px 100px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          opacity: useFadeIn(90, 20),
        }}>
          <NimblyLogo size={42} delay={90} />
          <div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.muted }}>
            hello@nimbly.live  ·  nimbly.live
          </div>
          <div style={{
            background: COLORS.red,
            color: "white",
            fontFamily: FONTS.display,
            fontSize: 18, letterSpacing: 3,
            padding: "12px 32px", borderRadius: 10,
          }}>
            LET'S TALK →
          </div>
        </div>
      </SceneBg>
    </SceneFade>
  );
};
