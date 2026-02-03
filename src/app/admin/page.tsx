import { redirect } from 'next/navigation'

export default function AdminRoot() {
  // Redirect the `/admin` root to the login page
  redirect('/admin/login')
}
