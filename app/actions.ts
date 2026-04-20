'use server'
import { supabase } from '../lib/supabase';
import { revalidatePath } from 'next/cache';

export async function agregarTarea(formData: FormData) {
  const titulo = formData.get('titulo');

  const { error } = await supabase
    .from('tareas')
    .insert([{ titulo }]);

  if (!error) revalidatePath('/');
}