import { Link } from 'remix';

export default function InfoBar() {
  return (
    <div className='h-auto flex-row bg-gradient-to-r from-green-500 to-yellow-500 text-slate-900 p-3 text-center'>
      👋 Notice of the Padel Africa AB Annual General Meeting 2024 &nbsp;
      <Link
        className='underline bold'
        to='/news/notice-of-padel-africa-ab-annual-general-meeting-2023'
      >
        More Information Here
      </Link>
    </div>
  );
}
