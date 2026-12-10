"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Cake,
  Check,
  Coins,
  Copy,
  Gift,
  Leaf,
  Package,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  UserPlus,
} from "lucide-react";
import {
  CLUB_OFFERS,
  INITIAL_SAMPLE_LEDGER,
  INITIAL_SAMPLE_ORDERS,
  calculatePointsBalance,
  calculatePointsForOrder,
  generateMembershipId,
  resolveClubTier,
  validateClubRegistration,
  type ClubMemberProfile,
  type ClubOrderRecord,
  type LoyaltyLedgerEntry,
} from "@/lib/baby-club";
import { PreviewNotice } from "@/components/PreviewNotice";
import { DigitalMembershipCard } from "@/components/baby-club/DigitalMembershipCard";

const CLUB_STORAGE_KEY = "gb-nappee-baby-club-v1";
const SIZES = ["Newborn (NB)", "Small (S)", "Medium (M)", "Large (L)", "XL"];

type ClubTab = "offers" | "points" | "orders" | "green";

interface StoredClubState {
  member: ClubMemberProfile;
  orders: ClubOrderRecord[];
  ledger: LoyaltyLedgerEntry[];
  claimedOffers: string[];
  requestedSample: boolean;
}

export function BabyClubClient() {
  const [state, setState] = useState<StoredClubState | null>(null);
  const [activeTab, setActiveTab] = useState<ClubTab>("offers");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string>("");

  // Registration Form State
  const [parentName, setParentName] = useState("");
  const [contact, setContact] = useState("");
  const [babyName, setBabyName] = useState("");
  const [babyBirthDate, setBabyBirthDate] = useState("");
  const [preferredSize, setPreferredSize] = useState("Newborn (NB)");
  const [linkedPassportCode, setLinkedPassportCode] = useState("");
  const [regErrors, setRegErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CLUB_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredClubState;
        if (parsed && parsed.member?.memberId) {
          setState(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persistState = (next: StoredClubState | null) => {
    setState(next);
    try {
      if (next) {
        window.localStorage.setItem(CLUB_STORAGE_KEY, JSON.stringify(next));
      } else {
        window.localStorage.removeItem(CLUB_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3500);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateClubRegistration({
      parentName,
      contact,
      preferredSize,
    });
    if (!check.valid) {
      setRegErrors(check.errors);
      return;
    }
    setRegErrors({});
    const today = new Date().toISOString().slice(0, 10);
    const member: ClubMemberProfile = {
      memberId: generateMembershipId(parentName),
      parentName: parentName.trim(),
      contact: contact.trim() || undefined,
      babyName: babyName.trim() || undefined,
      babyBirthDate: babyBirthDate || undefined,
      preferredSize,
      joinedAt: today,
      linkedPassportCode: linkedPassportCode.trim().toUpperCase() || undefined,
      isPreviewMember: true,
    };

    const nextState: StoredClubState = {
      member,
      orders: INITIAL_SAMPLE_ORDERS,
      ledger: [
        {
          id: `led-join-${Date.now()}`,
          date: today,
          type: "bonus",
          pointsDelta: 50,
          title: "Welcome Bonus upon joining Nappee Baby Club",
        },
        ...INITIAL_SAMPLE_LEDGER.slice(0, 2),
      ],
      claimedOffers: [],
      requestedSample: false,
    };
    persistState(nextState);
    showToast("Welcome to Nappee Baby Club! Your digital card is ready.");
  };

  const handleLoadSampleMember = () => {
    const nextState: StoredClubState = {
      member: {
        memberId: "NBC-MYS-ANA-2048",
        parentName: "Ananya R.",
        babyName: "Little Aarav",
        babyBirthDate: "2026-08-14",
        preferredSize: "Newborn (NB)",
        joinedAt: "2026-10-25",
        linkedPassportCode: "GB-SAMPLE-0142",
        isPreviewMember: true,
      },
      orders: INITIAL_SAMPLE_ORDERS,
      ledger: INITIAL_SAMPLE_LEDGER,
      claimedOffers: ["offer-welcome"],
      requestedSample: false,
    };
    persistState(nextState);
    showToast("Loaded interactive sample Baby Club member.");
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleReorder = (order: ClubOrderRecord) => {
    if (!state) return;
    const today = new Date().toISOString().slice(0, 10);
    const newId = `ORD-MYS-${Math.floor(1100 + Math.random() * 8800)}`;
    const earned = calculatePointsForOrder(order.amountInr);

    const newOrder: ClubOrderRecord = {
      ...order,
      id: newId,
      date: today,
      pointsEarned: earned,
      status: "Delivered",
    };

    const newLedgerEntry: LoyaltyLedgerEntry = {
      id: `led-${Date.now()}`,
      date: today,
      type: "earn",
      pointsDelta: earned,
      title: `Repeat order ${newId} (${order.size})`,
      orderId: newId,
    };

    persistState({
      ...state,
      orders: [newOrder, ...state.orders],
      ledger: [newLedgerEntry, ...state.ledger],
    });
    showToast(
      `Preview reorder ${newId} logged! +${earned} Loyalty Points added.`
    );
  };

  const handleRedeemPoints = (pointsToRedeem: number) => {
    if (!state) return;
    const balance = calculatePointsBalance(state.ledger);
    if (balance < pointsToRedeem) return;

    const today = new Date().toISOString().slice(0, 10);
    const entry: LoyaltyLedgerEntry = {
      id: `led-red-${Date.now()}`,
      date: today,
      type: "redeem",
      pointsDelta: -pointsToRedeem,
      title: `Redeemed ${pointsToRedeem} pts for member discount voucher`,
    };
    persistState({
      ...state,
      ledger: [entry, ...state.ledger],
    });
    showToast(`Redeemed ${pointsToRedeem} points in preview ledger!`);
  };

  const handleToggleSampleRequest = () => {
    if (!state) return;
    const nextReq = !state.requestedSample;
    persistState({ ...state, requestedSample: nextReq });
    showToast(
      nextReq
        ? "Sample request noted in preview mode."
        : "Sample request cleared."
    );
  };

  // Registration View
  if (!state) {
    return (
      <div className="space-y-8">
        <PreviewNotice
          tone="amber"
          title="Interactive Prototype — Preview Mode"
          description="This prototype demonstrates the complete Nappee Baby Club flow inside the web app. Registration, Digital Card, Loyalty Points, and 1-tap Reorders are stored privately in your browser until connected to your Nappee commerce backend."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Registration Form */}
          <form
            onSubmit={handleRegister}
            noValidate
            className="space-y-5 rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-forest sm:text-3xl">
                  Join Nappee Baby Club
                </h2>
                <p className="mt-1 text-sm text-earth">
                  Create your Digital Membership Card and unlock welcome savings.
                </p>
              </div>
              <button
                type="button"
                onClick={handleLoadSampleMember}
                className="min-h-[40px] rounded-full border border-sage-border bg-ivory px-4 text-xs font-semibold text-forest hover:bg-sage-light"
              >
                Preview Sample Member
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="club-parent-name"
                  className="block text-sm font-semibold text-forest"
                >
                  Parent Name <span className="text-red-700">*</span>
                </label>
                <input
                  id="club-parent-name"
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest"
                />
                {regErrors.parentName && (
                  <p className="mt-1 text-xs font-medium text-red-700">
                    {regErrors.parentName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="club-size"
                  className="block text-sm font-semibold text-forest"
                >
                  Current Diaper Size <span className="text-red-700">*</span>
                </label>
                <select
                  id="club-size"
                  value={preferredSize}
                  onChange={(e) => setPreferredSize(e.target.value)}
                  className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest"
                >
                  {SIZES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="club-baby-name"
                  className="block text-sm font-semibold text-forest"
                >
                  Baby Name / Nickname (optional)
                </label>
                <input
                  id="club-baby-name"
                  type="text"
                  value={babyName}
                  onChange={(e) => setBabyName(e.target.value)}
                  placeholder="Optional"
                  className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest"
                />
              </div>

              <div>
                <label
                  htmlFor="club-baby-dob"
                  className="block text-sm font-semibold text-forest"
                >
                  Baby Birth Date (optional, for birthday gift)
                </label>
                <input
                  id="club-baby-dob"
                  type="date"
                  value={babyBirthDate}
                  onChange={(e) => setBabyBirthDate(e.target.value)}
                  className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest"
                />
              </div>

              <div>
                <label
                  htmlFor="club-contact"
                  className="block text-sm font-semibold text-forest"
                >
                  Phone or Email (optional)
                </label>
                <input
                  id="club-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Optional for offer alerts"
                  className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest"
                />
                {regErrors.contact && (
                  <p className="mt-1 text-xs font-medium text-red-700">
                    {regErrors.contact}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="club-passport"
                  className="block text-sm font-semibold text-forest"
                >
                  Green Baby Passport ID (optional)
                </label>
                <input
                  id="club-passport"
                  type="text"
                  value={linkedPassportCode}
                  onChange={(e) => setLinkedPassportCode(e.target.value)}
                  placeholder="e.g. GB-SAMPLE-0142"
                  className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest uppercase placeholder:normal-case"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-forest px-7 py-3 text-base font-semibold text-ivory shadow-xs transition-colors hover:bg-forest-dark sm:w-auto"
            >
              <UserPlus className="h-5 w-5" aria-hidden="true" />
              <span>Create My Baby Club Card</span>
            </button>
          </form>

          {/* Benefits Summary Card */}
          <aside className="space-y-4 rounded-3xl border border-sage-border bg-ivory-warm/80 p-6 sm:p-8 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-forest">
              <Gift className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              <span>8 Member Benefits</span>
            </span>
            <h3 className="font-editorial text-2xl font-semibold text-forest">
              Why Join Nappee Baby Club?
            </h3>
            <ul className="space-y-2.5 text-sm text-earth">
              {[
                "Welcome Offer on your first Nappee purchase",
                "Loyalty Points earned on every order & redeemable later",
                "Birthday Gift & Milestone Surprise for your baby",
                "Exclusive Offers & member-only pack discounts",
                "Free Samples of new Nappee products",
                "Reviewed Baby Care Tips & hygiene support",
                "1-Tap Easy Reordering from purchase history",
                "Special Rewards for regular Nappee parents",
              ].map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    );
  }

  // Logged-In Prototype Dashboard
  const pointsBalance = calculatePointsBalance(state.ledger);
  const tier = resolveClubTier(state.orders.length);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-950">
          Prototype Preview · Stored Locally on Device
        </span>
        <button
          type="button"
          onClick={() => persistState(null)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-sage-border bg-white px-4 text-xs font-semibold text-forest hover:bg-ivory-warm"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset / Register New</span>
        </button>
      </div>

      {toastMsg && (
        <div
          role="status"
          className="rounded-2xl border border-forest/30 bg-sage-light px-4 py-3 text-sm font-semibold text-forest"
        >
          {toastMsg}
        </div>
      )}

      {/* Digital Membership Card */}
      <DigitalMembershipCard
        member={state.member}
        pointsBalance={pointsBalance}
        tier={tier}
      />

      {/* Dashboard Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Nappee Baby Club sections"
        className="grid grid-cols-2 gap-2 rounded-2xl border border-sage-border bg-white p-1.5 shadow-xs sm:grid-cols-4"
      >
        {(
          [
            { id: "offers", label: "Offers & Gifts", icon: Tag },
            { id: "points", label: `Points (${pointsBalance})`, icon: Coins },
            { id: "orders", label: "Orders & Reorder", icon: ShoppingBag },
            { id: "green", label: "Care & Green Impact", icon: Leaf },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-3 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? "bg-forest text-ivory shadow-xs"
                  : "text-earth hover:bg-ivory-warm hover:text-forest"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Offers, Birthday & Free Samples */}
      {activeTab === "offers" && (
        <div className="space-y-6">
          {/* Birthday & Milestone Banner */}
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-sage-border bg-ivory-warm/80 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-forest shadow-2xs">
                <Cake className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sage">
                  Birthday &amp; Milestone Surprise
                </p>
                <h3 className="font-editorial text-xl font-semibold text-forest">
                  {state.member.babyBirthDate
                    ? `Milestone tracking active (${state.member.babyBirthDate})`
                    : "Add your baby’s birth date for birthday gifts"}
                </h3>
                <p className="mt-1 text-sm text-earth">
                  {state.member.babyBirthDate
                    ? "Your Birthday & Half-Year Milestone Surprise voucher unlocks automatically ahead of the milestone."
                    : "Optional: include a birth date at signup to unlock baby’s milestone surprise."}
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-forest border border-sage-border">
              <Award className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              <span>{state.orders.length} Orders Logged</span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CLUB_OFFERS.map((offer) => {
              const lockedByOrders =
                offer.minOrdersRequired &&
                state.orders.length < offer.minOrdersRequired;
              const isSampleCard = offer.category === "Free Sample";

              return (
                <article
                  key={offer.id}
                  className="flex flex-col justify-between rounded-3xl border border-sage-border bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">
                        {offer.category}
                      </span>
                      <span className="text-xs font-medium text-muted">
                        {offer.badge}
                      </span>
                    </div>
                    <h3 className="font-editorial mt-3 text-xl font-semibold text-forest">
                      {offer.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-earth">
                      {offer.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-sage-border/60 pt-4">
                    <code className="rounded-xl bg-ivory px-3 py-1.5 text-xs font-bold text-forest border border-sage-border/70">
                      {offer.code}
                    </code>

                    {isSampleCard ? (
                      <button
                        type="button"
                        onClick={handleToggleSampleRequest}
                        className={`min-h-[40px] rounded-full px-4 text-xs font-semibold transition-colors ${
                          state.requestedSample
                            ? "bg-sage-light text-forest border border-forest/30"
                            : "bg-forest text-ivory hover:bg-forest-dark"
                        }`}
                      >
                        {state.requestedSample
                          ? "Sample Requested ✓"
                          : "Request Sample"}
                      </button>
                    ) : lockedByOrders ? (
                      <span className="text-xs font-medium text-muted">
                        Unlocks at {offer.minOrdersRequired} orders (currently{" "}
                        {state.orders.length})
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleCopyCode(offer.code)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-forest px-4 text-xs font-semibold text-ivory hover:bg-forest-dark"
                      >
                        {copiedCode === offer.code ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Loyalty Points & Auditable Ledger */}
      {activeTab === "points" && (
        <div className="space-y-6">
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sage">
                Available Balance
              </p>
              <p className="font-editorial mt-1 text-3xl font-semibold text-forest">
                {pointsBalance} Loyalty Points
              </p>
              <p className="mt-1 text-sm text-earth">
                Earn 1 point for every ₹10 spent on delivered Nappee orders.
              </p>
            </div>
            <button
              type="button"
              disabled={pointsBalance < 50}
              onClick={() => handleRedeemPoints(50)}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-6 text-sm font-semibold text-ivory hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Redeem 50 pts (Preview)</span>
            </button>
          </div>

          <div className="overflow-hidden rounded-3xl border border-sage-border bg-white shadow-xs">
            <div className="border-b border-sage-border/60 px-6 py-4">
              <h3 className="font-editorial text-xl font-semibold text-forest">
                Points Activity Ledger
              </h3>
            </div>
            <ul className="divide-y divide-sage-border/50">
              {state.ledger.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-center justify-between gap-4 px-6 py-4 text-sm"
                >
                  <div>
                    <p className="font-semibold text-forest">{entry.title}</p>
                    <p className="text-xs text-muted">
                      {entry.date} · {entry.type.toUpperCase()}
                    </p>
                  </div>
                  <span
                    className={`font-bold ${
                      entry.pointsDelta >= 0 ? "text-forest" : "text-amber-800"
                    }`}
                  >
                    {entry.pointsDelta >= 0
                      ? `+${entry.pointsDelta}`
                      : entry.pointsDelta}{" "}
                    pts
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Tab 3: Purchase History & 1-Tap Reordering */}
      {activeTab === "orders" && (
        <div className="space-y-4">
          {state.orders.map((order) => (
            <article
              key={order.id}
              className="flex flex-col justify-between gap-4 rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sage-light text-forest">
                  <Package className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-sage">
                      {order.id}
                    </span>
                    <span className="rounded-full bg-sage-light px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                      {order.status}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-1 text-lg font-semibold text-forest">
                    {order.productName}
                  </h3>
                  <p className="text-sm text-earth">
                    Size: {order.size} · {order.packCount} pack(s) · ₹
                    {order.amountInr} · Ordered {order.date}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-forest">
                    +{order.pointsEarned} Loyalty Points earned
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleReorder(order)}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-5 text-sm font-semibold text-ivory transition-colors hover:bg-forest-dark"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Reorder in 1 Tap</span>
              </button>
            </article>
          ))}
        </div>
      )}

      {/* Tab 4: Baby Care Tips & Green Beginning Integration */}
      {activeTab === "green" && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-sage-border bg-forest p-6 text-ivory shadow-xs sm:p-8">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory/15 px-3 py-1 text-xs font-semibold text-sage-light">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Green Beginning Connection</span>
              </span>
              <h3 className="font-editorial text-2xl font-semibold !text-ivory">
                Every Order Supports a Greener Tomorrow
              </h3>
              <p className="text-sm leading-relaxed text-ivory/85">
                Follow verified community plantation batches from Nappee Mysuru
                or view your hospital-issued Green Baby Passport directly from
                your Club hub.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={
                  state.member.linkedPassportCode
                    ? `/passport?code=${encodeURIComponent(
                        state.member.linkedPassportCode
                      )}`
                    : "/passport"
                }
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-ivory px-5 text-sm font-semibold text-forest hover:bg-ivory-warm"
              >
                <span>Open Green Baby Passport</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/tree-journey"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-ivory/35 px-5 text-sm font-semibold text-ivory hover:bg-ivory/10"
              >
                <span>Plantation Updates</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:p-8">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">
                <span>Care Resources</span>
              </span>
              <h3 className="font-editorial text-2xl font-semibold text-forest">
                Baby Care &amp; Hygiene Tips
              </h3>
              <p className="text-sm leading-relaxed text-earth">
                Quick-reference newborn checklists, gentle diaper hygiene, and
                safe home/hospital disposal guides—kept strictly separate from
                promotional offers.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href="/parents-guide"
                className="inline-flex min-h-[44px] items-center rounded-full border border-sage-border bg-ivory px-4 text-xs font-semibold text-forest hover:bg-sage-light"
              >
                Parents Guide
              </Link>
              <Link
                href="/baby-care"
                className="inline-flex min-h-[44px] items-center rounded-full border border-sage-border bg-ivory px-4 text-xs font-semibold text-forest hover:bg-sage-light"
              >
                Baby &amp; Diaper Care
              </Link>
              <Link
                href="/safe-disposal"
                className="inline-flex min-h-[44px] items-center rounded-full border border-sage-border bg-ivory px-4 text-xs font-semibold text-forest hover:bg-sage-light"
              >
                Safe Diaper Disposal
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
