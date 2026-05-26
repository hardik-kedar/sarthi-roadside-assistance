import { ArrowDownToLine, BarChart3, Crown, ReceiptText } from "lucide-react";
import { useEffect, useState } from "react";

import Card from "../../components/ui/Card";
import { fetchMechanicEarnings, fetchMechanicSubscription } from "../../features/mechanic/api/mechanic-api";
import EarningsCard from "../../features/mechanic/components/EarningsCard";
import SubscriptionStatusCard from "../../features/mechanic/components/SubscriptionStatusCard";

export default function MechanicEarningsPage() {
  const [earnings, setEarnings] = useState(null);
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    Promise.all([fetchMechanicEarnings(), fetchMechanicSubscription()]).then(([earningsData, subscriptionData]) => {
      setEarnings(earningsData);
      setSubscription(subscriptionData);
    });
  }, []);

  const data = earnings || {
    today: 0,
    weekly: 0,
    monthly: 0,
    completedJobs: 0,
    commission: { gross: 0, platformFee: 0, net: 0 },
    withdrawals: [],
  };

  return (
    <main className="min-h-screen bg-[#0A0F18] px-4 pb-28 pt-5 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#30D158]">Mechanic earnings</p>
          <h1 className="mt-2 text-4xl font-black sm:text-5xl">Revenue cockpit</h1>
          <p className="mt-2 text-white/50">Daily, weekly, monthly income, commissions, subscription fees, and payouts.</p>
        </header>

        <section className="mt-6 grid gap-4 lg:grid-cols-3">
          <EarningsCard label="Today" value={data.today} tone="success" helper="Live day settlement estimate" />
          <EarningsCard label="This week" value={data.weekly} tone="warning" helper={`${data.completedJobs} completed jobs`} />
          <EarningsCard label="This month" value={data.monthly} helper="Before final settlement" />
        </section>

        <section className="mt-6 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <SubscriptionStatusCard subscription={subscription} />

          <Card>
            <div className="flex items-center gap-2">
              <ReceiptText className="text-[#FF9F0A]" />
              <h2 className="text-2xl font-black">Commission breakdown</h2>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-sm text-white/45">Gross</p>
                <p className="mt-2 text-2xl font-black">₹{data.commission.gross}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-sm text-white/45">Platform fee</p>
                <p className="mt-2 text-2xl font-black text-[#FF9F0A]">₹{data.commission.platformFee}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-sm text-white/45">Net payout</p>
                <p className="mt-2 text-2xl font-black text-[#30D158]">₹{data.commission.net}</p>
              </div>
            </div>
          </Card>
        </section>

        <section className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <div className="flex items-center gap-2">
              <BarChart3 className="text-white/60" />
              <h2 className="text-2xl font-black">Analytics</h2>
            </div>
            <div className="mt-6 h-56 rounded-[24px] border border-white/10 bg-black/25 p-4">
              <div className="flex h-full items-end gap-3">
                {[42, 68, 56, 88, 74, 92, 63].map((height, index) => (
                  <div key={index} className="flex flex-1 flex-col justify-end">
                    <div className="rounded-t-xl bg-[#FF9F0A]" style={{ height: `${height}%` }} />
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2">
              <ArrowDownToLine className="text-[#30D158]" />
              <h2 className="text-2xl font-black">Withdrawals</h2>
            </div>
            <div className="mt-5 space-y-3">
              {data.withdrawals.map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div>
                    <p className="font-bold">{item.id}</p>
                    <p className="text-sm text-white/45">{item.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black">₹{item.amount}</p>
                    <p className={item.status === "Processed" ? "text-sm text-[#30D158]" : "text-sm text-[#FF9F0A]"}>{item.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="mt-6">
          <Card>
            <Crown className="text-[#FF9F0A]" />
            <h2 className="mt-4 text-2xl font-black">Subscription visibility</h2>
            <p className="mt-2 text-white/45">Sarthi Pro fees and benefits are surfaced here before payment provider integration.</p>
          </Card>
        </section>
      </div>
    </main>
  );
}
