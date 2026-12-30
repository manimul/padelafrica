// People never see this field. Anything typed in it came from a spam bot.
export default function SpamTrap() {
  return (
    <div className='hidden' aria-hidden='true'>
      <input type='text' name='website' tabIndex={-1} autoComplete='off' />
    </div>
  );
}
