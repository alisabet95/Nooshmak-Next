"use client";

import { useState, useCallback } from "react";
import { links } from "@/constants/links";
import OtpCells, { normalizeDigits } from "@/components/OtpCells";

type LinksVaultProps = {
  pass: string;
};

const LENGTH = 4;

export default function LinksVault({ pass }: LinksVaultProps) {
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(""));
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const entered = digits.join("");
    if (entered.length === LENGTH && entered === normalizeDigits(pass)) {
      setUnlocked(true);
      setError("");
    } else {
      setError("Incorrect password.");
      setDigits(Array(LENGTH).fill(""));
    }
  }

  const handleCopy = useCallback(async (id: number, address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1600);
    } catch {
      setError("Could not copy — clipboard unavailable.");
    }
  }, []);

  if (!unlocked) {
    return (
      <section className="vault">
        <h2 className="vault__heading">Private Links</h2>
        <p className="vault__subtitle">Enter the password to view the links.</p>
        <form className="vault__form vault__form--pin" onSubmit={handleSubmit}>
          <OtpCells
            value={digits}
            onChange={setDigits}
            length={LENGTH}
            error={Boolean(error)}
          />
          <button
            type="submit"
            className="vault__submit"
            disabled={digits.some((d) => !d)}
          >
            Unlock
          </button>
        </form>
        {error && (
          <p className="vault__error" role="alert">
            {error}
          </p>
        )}
      </section>
    );
  }

  return (
    <section className="vault">
      <h2 className="vault__heading">Private Links</h2>
      <ul className="vault__list">
        {links.map((link) => (
          <li key={link.id} className="vault__row">
            <div className="vault__meta">
              <span className="vault__flag" aria-hidden="true">
                {link.flag}
              </span>
              <span className="vault__name">{link.name}</span>
              <span className="vault__country">{link.country}</span>
            </div>
            <code className="vault__address" title={link.address}>
              {link.address}
            </code>
            <button
              type="button"
              className="vault__copy"
              onClick={() => handleCopy(link.id, link.address)}
              aria-label={`Copy ${link.name} link`}
            >
              {copiedId === link.id ? "Copied ✓" : "Copy"}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
