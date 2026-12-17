import { createSupabaseServerClient } from '@/lib/supabase-server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const supabase = createSupabaseServerClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Listeyi kaydetmek için giriş yapmalısınız.' }, { status: 401 });
  }

  const { listName, listData } = await request.json();

  if (!listName || !listData) {
    return NextResponse.json({ error: 'Liste adı veya verisi eksik.' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('tier_lists')
    .insert([
      { 
        user_id: user.id, 
        list_name: listName, 
        list_data: listData,
      }
    ])
    .select('id,created_at,list_name,list_data')
    .single();

  if (error) {
    return NextResponse.json({ error: 'İşlem tamamlanamadı.' }, { status: 500, headers: {'Cache-Control':'private, no-store'} });
  }

  return NextResponse.json(data,{headers:{'Cache-Control':'private, no-store'}});
}