-- Records how a driver intends to access a vehicle, without changing or
-- invalidating historical waitlist entries and rider registrations.

begin;

alter table public.waitlist_entries
  add column if not exists vehicle_access text;

alter table public.waitlist_entries
  drop constraint if exists waitlist_entries_vehicle_access_valid,
  drop constraint if exists waitlist_entries_driver_vehicle_access_required;

alter table public.waitlist_entries
  add constraint waitlist_entries_vehicle_access_valid
    check (vehicle_access is null or vehicle_access in ('own_vehicle', 'partner_vehicle')) not valid,
  add constraint waitlist_entries_driver_vehicle_access_required
    check (category <> 'Driver' or vehicle_access in ('own_vehicle', 'partner_vehicle')) not valid;

comment on column public.waitlist_entries.vehicle_access is
  'Driver vehicle arrangement: own_vehicle or partner_vehicle. Riders do not provide this field.';

commit;
