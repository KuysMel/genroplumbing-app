export const bookingEmail = 'abadiola4@gmail.com';
export const bookingPhone = '+639813997654';

export const emptyBookingForm = {
  name: '',
  phone: '',
  email: '',
  service: '',
  date: '',
  time: '',
  address: '',
};

export type BookingFormData = typeof emptyBookingForm;

export const isEmailJsConfigurationReady = (
  values: Array<string | undefined>,
) => values.every((value) => {
  const normalizedValue = value?.trim().toLowerCase();

  return Boolean(
    normalizedValue
    && !normalizedValue.includes('your_')
    && !normalizedValue.includes('test_')
    && !normalizedValue.includes('_test'),
  );
});

export const formatBookingRequest = (booking: BookingFormData) => [
  'Hello GENRO, I would like to request an appointment.',
  '',
  `Name: ${booking.name}`,
  `Mobile: ${booking.phone}`,
  `Email: ${booking.email || 'Not provided'}`,
  `Service: ${booking.service}`,
  `Preferred date: ${booking.date}`,
  `Preferred time: ${booking.time}`,
  `Address / details: ${booking.address || 'Not provided'}`,
].join('\n');

export const createSmsBookingUrl = (booking: BookingFormData) => (
  `sms:${bookingPhone}?body=${encodeURIComponent(formatBookingRequest(booking))}`
);

export const createEmailBookingUrl = (booking: BookingFormData) => (
  `mailto:${bookingEmail}?subject=${encodeURIComponent(`Appointment request from ${booking.name}`)}`
  + `&body=${encodeURIComponent(formatBookingRequest(booking))}`
);
