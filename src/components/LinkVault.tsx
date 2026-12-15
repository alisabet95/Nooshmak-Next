"use client";

import { useState, useCallback } from "react";
import { links } from "@/constants/links";

type LinksVaultProps = {
  pass: string;
};

export default function LinksVault({ pass }: LinksVaultProps) {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password === pass) {
      setUnlocked(true);
      setError("");
    } else {
      setError("Incorrect password.");
      setPassword("");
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
        <form className="vault__form" onSubmit={handleSubmit}>
          <input
            type="password"
            className="vault__input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="off"
            aria-label="Password"
          />
          <button type="submit" className="vault__submit" disabled={!password}>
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
