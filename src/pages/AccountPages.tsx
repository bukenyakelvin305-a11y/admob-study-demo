import { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  FileCheck2,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { PAYMENT_TRANSACTIONS } from '../data/admobData';

export function PolicyCenterPage() {
  return (
    <div>
      <div className="border-b border-[#e0e0e0] bg-[#f8f9fa] px-4 py-3.5">
        <h1 className="text-[20px] font-normal text-[#3c4043]">Policy center</h1>
        <p className="mt-0.5 text-[12px] text-[#5f6368]">
          Track ad serving status and policy compliance
        </p>
      </div>

      <div className="h-[10px] bg-[#f1f3f4]" />

      <section className="border-y border-[#e0e0e0] bg-white p-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#137333]" />
          <div>
            <h2 className="text-[16px] font-medium text-[#202124]">
              No current policy issues
            </h2>
            <p className="mt-1 text-[13px] text-[#5f6368]">
              Good job! All apps in your account are currently complying with
              Google AdMob program policies and ad serving is unrestricted.
            </p>
          </div>
        </div>
      </section>

      <div className="h-[10px] bg-[#f1f3f4]" />

      <section className="divide-y divide-[#e8eaed] border-y border-[#e0e0e0] bg-white">
        <div className="px-4 py-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <FileCheck2 className="h-4 w-4 text-[#1a73e8]" />
              <span className="text-[14px] font-medium text-[#202124]">
                app-ads.txt verification
              </span>
            </div>
            <span className="rounded-full bg-[#e6f4ea] px-2.5 py-0.5 text-[11px] font-medium text-[#137333]">
              Verified
            </span>
          </div>
          <p className="mt-1.5 text-[12px] text-[#5f6368]">
            Torch Flashlight (com.torch.flashlight.android) &bull; Crawled Apr 18
          </p>
        </div>

        <div className="px-4 py-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#1a73e8]" />
              <span className="text-[14px] font-medium text-[#202124]">
                GDPR &amp; Privacy messaging
              </span>
            </div>
            <span className="rounded-full bg-[#e6f4ea] px-2.5 py-0.5 text-[11px] font-medium text-[#137333]">
              Active
            </span>
          </div>
          <p className="mt-1.5 text-[12px] text-[#5f6368]">
            Consent message published for EEA &amp; UK users via Google UMP SDK
          </p>
        </div>
      </section>
    </div>
  );
}

export function PaymentsPage() {
  return (
    <div>
      <div className="border-b border-[#e0e0e0] bg-[#f8f9fa] px-4 py-3.5">
        <h1 className="text-[20px] font-normal text-[#3c4043]">Payments</h1>
        <p className="mt-0.5 text-[12px] text-[#5f6368]">
          Earnings, payment threshold, and payout history
        </p>
      </div>

      <div className="h-[10px] bg-[#f1f3f4]" />

      {/* Current Earnings Balance */}
      <section className="border-y border-[#e0e0e0] bg-white p-4">
        <div className="text-[12.5px] text-[#5f6368]">Your earnings</div>
        <div className="mt-1 text-[28px] font-normal text-[#202124] tabular-nums">
          $5,785.46
        </div>
        <div className="mt-3">
          <div className="flex justify-between text-[11.5px] text-[#5f6368]">
            <span>Payment threshold: $100.00</span>
            <span className="font-medium text-[#137333]">100% reached</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#e8eaed]">
            <div className="h-full w-full rounded-full bg-[#1a73e8]" />
          </div>
        </div>
      </section>

      <div className="h-[10px] bg-[#f1f3f4]" />

      {/* How you get paid */}
      <section className="border-y border-[#e0e0e0] bg-white p-4">
        <h2 className="text-[15px] font-medium text-[#202124]">
          How you get paid
        </h2>
        <div className="mt-3 flex items-center gap-3 rounded-lg border border-[#e0e0e0] p-3">
          <CreditCard className="h-5 w-5 text-[#1a73e8]" />
          <div>
            <div className="text-[13.5px] font-medium text-[#202124]">
              Wire transfer to bank account •••• 4829
            </div>
            <div className="text-[12px] text-[#5f6368]">
              Primary &bull; Automatic monthly payout on the 21st
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-[12.5px]">
          <span className="text-[#5f6368]">Tax information</span>
          <span className="font-medium text-[#137333]">Approved</span>
        </div>
      </section>

      <div className="h-[10px] bg-[#f1f3f4]" />

      {/* Transactions */}
      <section className="border-y border-[#e0e0e0] bg-white">
        <div className="border-b border-[#e8eaed] px-4 py-3">
          <h2 className="text-[15px] font-medium text-[#202124]">
            Transactions
          </h2>
        </div>
        <div className="divide-y divide-[#f1f3f4]">
          {PAYMENT_TRANSACTIONS.map((tx) => (
            <div
              key={tx.id}
              className="flex items-start justify-between px-4 py-3 text-[13px]"
            >
              <div className="pr-3">
                <div className="text-[#202124]">{tx.description}</div>
                <div className="mt-0.5 text-[11.5px] text-[#5f6368]">
                  {tx.date}
                </div>
              </div>
              <div className="text-right tabular-nums">
                <div className="font-medium text-[#202124]">{tx.amount}</div>
                <div
                  className={`text-[11px] font-medium ${
                    tx.status === 'Paid' ? 'text-[#137333]' : 'text-[#b06000]'
                  }`}
                >
                  {tx.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function SettingsPage() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [policyEmails, setPolicyEmails] = useState(true);

  return (
    <div>
      <div className="border-b border-[#e0e0e0] bg-[#f8f9fa] px-4 py-3.5">
        <h1 className="text-[20px] font-normal text-[#3c4043]">Settings</h1>
        <p className="mt-0.5 text-[12px] text-[#5f6368]">
          Account information, access, and preferences
        </p>
      </div>

      <div className="h-[10px] bg-[#f1f3f4]" />

      <section className="border-y border-[#e0e0e0] bg-white p-4">
        <h2 className="text-[15px] font-medium text-[#202124]">
          Account information
        </h2>
        <dl className="mt-3 space-y-2.5 text-[13px]">
          <div className="flex justify-between">
            <dt className="text-[#5f6368]">Publisher ID</dt>
            <dd className="font-mono text-[#202124]">pub-8492014829301425</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#5f6368]">AdSense Customer ID</dt>
            <dd className="font-mono text-[#202124]">714-298-4031</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#5f6368]">Reporting time zone</dt>
            <dd className="text-[#202124]">(UTC-08:00) Pacific Time</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#5f6368]">Currency</dt>
            <dd className="text-[#202124]">US Dollar (USD $)</dd>
          </div>
        </dl>
      </section>

      <div className="h-[10px] bg-[#f1f3f4]" />

      <section className="border-y border-[#e0e0e0] bg-white p-4">
        <h2 className="text-[15px] font-medium text-[#202124]">
          Email preferences
        </h2>
        <div className="mt-3 space-y-3 text-[13px]">
          {[
            {
              label: 'Performance & optimization alerts',
              val: emailAlerts,
              set: setEmailAlerts,
            },
            {
              label: 'Weekly monetization summary',
              val: weeklyDigest,
              set: setWeeklyDigest,
            },
            {
              label: 'Policy & compliance notices',
              val: policyEmails,
              set: setPolicyEmails,
            },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <span className="text-[#202124]">{item.label}</span>
              <button
                type="button"
                onClick={() => item.set(!item.val)}
                className={`h-5 w-9 rounded-full p-0.5 transition ${
                  item.val ? 'bg-[#1a73e8]' : 'bg-[#bdbdbd]'
                }`}
              >
                <span
                  className={`block h-4 w-4 rounded-full bg-white transition ${
                    item.val ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      <div className="h-[10px] bg-[#f1f3f4]" />

      <section className="border-y border-[#e0e0e0] bg-white p-4">
        <h2 className="text-[15px] font-medium text-[#202124]">Users</h2>
        <div className="mt-3 flex items-center justify-between text-[13px]">
          <div className="flex items-center gap-2.5">
            <UserCheck className="h-4 w-4 text-[#1a73e8]" />
            <div>
              <div className="text-[#202124]">publisher@torchapp.io</div>
              <div className="text-[11.5px] text-[#5f6368]">Administrator</div>
            </div>
          </div>
          <span className="rounded bg-[#e8f0fe] px-2 py-0.5 text-[11px] font-medium text-[#1a73e8]">
            Active
          </span>
        </div>
      </section>
    </div>
  );
}
