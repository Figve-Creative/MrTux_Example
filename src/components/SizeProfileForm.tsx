import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SizeProfile, useApp } from "@/context/AppContext";
import MeasureHelp from "@/components/MeasureDiagram";

const MEASUREMENTS = [
  { key: "chest", label: "Chest", hint: "Around the fullest part, arms down." },
  { key: "waist", label: "Waist", hint: "At the natural waist, over a shirt." },
  { key: "hips", label: "Hips", hint: "Around the seat at its fullest." },
  { key: "outseam", label: "Outseam", hint: "Waist down the outside of the leg to the shoe." },
  { key: "neck", label: "Neck", hint: "Where the collar sits, plus a finger." },
  { key: "sleeve", label: "Sleeve", hint: "Centre back neck to wrist bone." },
];

const BRANDS = ["Tom Ford", "Brioni", "Hugo Boss", "Ralph Lauren", "Canali", "Ermenegildo Zegna"];
const JACKETS = ["36S", "36R", "38S", "38R", "40R", "40L", "42R", "42L", "44R", "44L", "46R", "48R"];
const TROUSERS = ["28", "30", "32", "34", "36", "38", "40", "42"];
const SHIRTS = ["14.5", "15", "15.5", "16", "16.5", "17", "17.5", "18"];
const SHOES = ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "13", "14"];
const COAT_LENGTHS = ["Short", "Regular", "Long", "Extra long"];

// Everyday (off-the-rack) size choices.
const JEAN_SIZES = Array.from({ length: 9 }, (_, i) => 28 + i * 2).flatMap((w) =>
  [28, 30, 32, 34].map((l) => `${w} x ${l}`),
);
const SHIRT_LETTER = ["S", "M", "L", "XL", "2XL", "3XL"];
const SHIRT_NECK = ["14.5", "15", "15.5", "16", "16.5", "17", "17.5", "18"];
const EVERYDAY_JACKETS = [
  "36S", "36R", "38S", "38R", "38L", "40S", "40R", "40L", "42S", "42R", "42L",
  "44R", "44L", "46R", "46L", "48R", "48L", "50R", "50L", "52R",
];

const EVERYDAY: { key: string; label: string; groups: { label?: string; options: string[] }[] }[] = [
  { key: "jeans", label: "Jeans (waist x length)", groups: [{ options: JEAN_SIZES }] },
  {
    key: "dressShirt",
    label: "Dress shirt",
    groups: [
      { label: "Letter size", options: SHIRT_LETTER },
      { label: "Neck size (inches)", options: SHIRT_NECK },
    ],
  },
  { key: "jacket", label: "Jacket / blazer", groups: [{ options: EVERYDAY_JACKETS }] },
];

const fieldClass =
  "w-full border border-input bg-card px-3 py-2.5 text-sm text-foreground focus:outline-none focus:border-highlight";

const SizeProfileForm = ({ onSaved }: { onSaved?: () => void }) => {
  const { sizeProfile, setSizeProfile } = useApp();
  const [method, setMethod] = useState<"measurements" | "brands">(
    sizeProfile.method === "brands" ? "brands" : "measurements",
  );
  const [measurements, setMeasurements] = useState<Record<string, string>>(sizeProfile.measurements ?? {});
  const [brand, setBrand] = useState(BRANDS[0]);
  const [brandSizes, setBrandSizes] = useState<SizeProfile["brandSizes"]>(sizeProfile.brandSizes ?? {});
  const [shoeSize, setShoeSize] = useState(sizeProfile.shoeSize ?? "");
  const [saved, setSaved] = useState(false);

  const current = brandSizes?.[brand] ?? { jacket: "", trouser: "", shirt: "" };
  const setBrandField = (field: "jacket" | "trouser" | "shirt", value: string) =>
    setBrandSizes({ ...(brandSizes ?? {}), [brand]: { ...current, [field]: value } });

  const save = () => {
    setSizeProfile({ method, measurements, brandSizes, shoeSize });
    setSaved(true);
    onSaved?.();
  };

  return (
    <div>
      <div className="flex border border-border">
        {(["measurements", "brands"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMethod(m)}
            className={`flex-1 py-3 text-[11px] uppercase tracking-[0.18em] transition-colors ${
              method === m ? "bg-ink text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {m === "measurements" ? "My Measurements" : "Brand Sizes"}
          </button>
        ))}
      </div>

      {method === "measurements" ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {MEASUREMENTS.map((f) => (
            // A div + htmlFor (not a wrapping <label>) so the help button next to the
            // label doesn't become the label's "control" instead of the input.
            <div key={f.key} className="block">
              <div className="flex items-center gap-2">
                <label htmlFor={`measure-${f.key}`} className="eyebrow">
                  {f.label}
                </label>
                <MeasureHelp kind={f.key} label={f.label} />
              </div>
              <input
                id={`measure-${f.key}`}
                inputMode="decimal"
                placeholder="inches"
                value={measurements[f.key] ?? ""}
                onChange={(e) => setMeasurements({ ...measurements, [f.key]: e.target.value })}
                className={`${fieldClass} mt-2`}
              />
              <span className="mt-1.5 block text-[11px] text-muted-foreground">{f.hint}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6">
          <label className="block">
            <span className="eyebrow">Brand</span>
            <select value={brand} onChange={(e) => setBrand(e.target.value)} className={`${fieldClass} mt-2`}>
              {BRANDS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {[
              { label: "Jacket", field: "jacket" as const, options: JACKETS },
              { label: "Trouser", field: "trouser" as const, options: TROUSERS },
              { label: "Shirt", field: "shirt" as const, options: SHIRTS },
            ].map((s) => (
              <label key={s.field} className="block">
                <span className="eyebrow">{s.label}</span>
                <select
                  value={current[s.field]}
                  onChange={(e) => setBrandField(s.field, e.target.value)}
                  className={`${fieldClass} mt-2`}
                >
                  <option value="">Select</option>
                  {s.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>

          {Object.keys(brandSizes ?? {}).length > 0 && (
            <p className="mt-4 text-xs text-muted-foreground">
              Saved for: {Object.keys(brandSizes ?? {}).join(", ")}
            </p>
          )}
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow">Shoe size</span>
          <select value={shoeSize} onChange={(e) => setShoeSize(e.target.value)} className={`${fieldClass} mt-2`}>
            <option value="">Select</option>
            {SHOES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        {/* Coat length lives inside `measurements` (as a unitless entry) so it
            syncs without a database change. */}
        <label className="block">
          <span className="eyebrow">Coat length</span>
          <select
            value={measurements.coatLength ?? ""}
            onChange={(e) => setMeasurements({ ...measurements, coatLength: e.target.value })}
            className={`${fieldClass} mt-2`}
          >
            <option value="">Select</option>
            {COAT_LENGTHS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>

      {/* Everyday sizes: what he wears off the rack. Helps staff cross-check the
          measurements. Stored inside `measurements` (unitless) like coat length. */}
      <div className="mt-8 border-t border-border pt-6">
        <p className="eyebrow">Your everyday sizes (optional)</p>
        <p className="mt-1 text-[11px] text-muted-foreground">
          What you normally buy off the rack. It helps us double-check your fit.
        </p>
        <div className="mt-4 grid gap-5 sm:grid-cols-3">
          {EVERYDAY.map((f) => (
            <div key={f.key} className="block">
              <label htmlFor={`everyday-${f.key}`} className="eyebrow">
                {f.label}
              </label>
              <select
                id={`everyday-${f.key}`}
                value={measurements[f.key] ?? ""}
                onChange={(e) => setMeasurements({ ...measurements, [f.key]: e.target.value })}
                className={`${fieldClass} mt-2`}
              >
                <option value="">Select</option>
                {f.groups.map((g, gi) =>
                  g.label ? (
                    <optgroup key={gi} label={g.label}>
                      {g.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </optgroup>
                  ) : (
                    g.options.map((o) => <option key={o}>{o}</option>)
                  ),
                )}
              </select>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button variant="ink" size="lg" className="h-12 px-8" onClick={save}>
          Save My Sizes
        </Button>
        {saved && (
          <span className="text-xs text-muted-foreground">
            Saved. We'll use this as your starting point and fit you exactly when you pick up in-store.
          </span>
        )}
      </div>
    </div>
  );
};

export default SizeProfileForm;
