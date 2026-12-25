alter table public.u_profiles add column avatar text;

create function public.u_set_avatar(a text) returns void
language plpgsql security definer set search_path = public
as $$ begin
  if a is null or length(a) > 40000 or a !~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$' then raise exception 'bad image'; end if;
  update u_profiles set avatar = a where id = auth.uid();
end $$;
grant execute on function public.u_set_avatar(text) to authenticated;
