import { describe, expect, it } from 'vitest';
import { siteConfig, siteConfigSchema } from '../src/data/site';

describe('siteConfig', () => {
  it('publica os canais oficiais de contato', () => {
    expect(siteConfig.contact.phone.replace(/\D/g, '')).toBe('5519971334242');
    expect(siteConfig.contact.whatsapp.replace(/\D/g, '')).toBe('5519971334242');
    expect(siteConfig.contact.instagram).toBe('@oncovetdanigodoy');
  });

  it('é validado pelo schema do Zod', () => {
    expect(siteConfigSchema.safeParse(siteConfig).success).toBe(true);
  });

  it('identifica todos os feedbacks demonstrativos como mocks', () => {
    expect(siteConfig.feedbacks.length).toBeGreaterThanOrEqual(6);
    expect(siteConfig.feedbacks.every((feedback) => feedback.isMock)).toBe(true);
  });

  it('publica as cidades e o horário de atendimento informados', () => {
    const cities = new Set(siteConfig.locations.map((location) => location.city));
    const locationNames = siteConfig.locations.map((location) => location.name);

    expect(cities).toEqual(new Set(['Campinas', 'Hortolândia', 'Vinhedo']));
    expect(locationNames).toEqual([
      'Hospital Veterinário Seres',
      'Barão Geraldo',
      'Chácara Primavera',
      'Atendimento em Hortolândia',
      'Atendimento em Vinhedo',
    ]);
    expect(siteConfig.locations.every((location) => location.schedule === 'Segunda a sábado, das 8h às 21h')).toBe(
      true,
    );
  });
});
