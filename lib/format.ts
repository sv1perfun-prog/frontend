const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export const formatPrice = (value: number) => currency.format(value);

/** Formats a calendar date such as "1990-05-20" without shifting it to the local time zone. */
export const formatCalendarDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString(undefined, { dateStyle: "long", timeZone: "UTC" });
