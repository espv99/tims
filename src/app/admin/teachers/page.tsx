'use client'

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { isLocalImageUrl } from '@/lib/image-url'
import { useSession } from '@/components/session-provider'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Label } from '@/components/ui/label'
import { SupabaseUpload } from '@/components/admin/supabase-upload'

interface Teacher {
  id: string
  name: string
  title: string | null
  specialty: string | null
  email: string | null
  photo: string | null
  role: 'COORDINATOR' | 'CAREER_COMMISSION_MEMBER' | 'EVALUATION_COMMISSION_MEMBER' | 'PAO_TUTOR'
  createdAt: string
}

const emptyForm = { name: '', title: '', specialty: '', email: '', photo: '', role: 'COORDINATOR' }

function PageSkeleton() {
  return (
    <div>
      <Skeleton className="h-8 w-48 mb-6" />
      <Skeleton className="h-64 w-full mb-6 rounded-xl" />
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40" />
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="py-4 flex items-center gap-3">
                <Skeleton className="w-11 h-11 rounded-full shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function AdminTeachers() {
  const t = useTranslations('admin.teachers')
  const tAdmin = useTranslations('admin')
  const { data: session } = useSession()
  const isAdmin = session?.user?.role === 'ADMIN'

  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState(emptyForm)

  useEffect(() => {
    fetchTeachers()
  }, [])

  const fetchTeachers = async () => {
    try {
      const res = await fetch('/api/teachers')
      if (res.ok) setTeachers(await res.json())
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await fetch('/api/teachers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setFormData(emptyForm)
        fetchTeachers()
      } else alert(t('createError'))
    } catch {
      alert(t('createError'))
    } finally {
      setSubmitting(false)
    }
  }

  const handleEdit = (item: Teacher) => {
    setEditingId(item.id)
    setEditData({
      name: item.name,
      title: item.title || '',
      specialty: item.specialty || '',
      email: item.email || '',
      photo: item.photo || '',
      role: item.role || 'COORDINATOR',
    })
  }

  const handleUpdate = async (id: string) => {
    setSubmitting(true)
    try {
      const res = await fetch(`/api/teachers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData),
      })
      if (res.ok) {
        setEditingId(null)
        fetchTeachers()
      } else alert(t('updateError'))
    } catch {
      alert(t('updateError'))
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm(t('deleteConfirm'))) return
    try {
      const res = await fetch(`/api/teachers/${id}`, { method: 'DELETE' })
      if (res.ok) fetchTeachers()
      else alert(t('deleteError'))
    } catch {
      alert(t('deleteError'))
    }
  }

  if (loading) return <PageSkeleton />

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">{t('pageTitle')}</h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>{t('createTitle')}</CardTitle>
          <CardDescription>{t('createDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">{t('fieldName')}</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="title">{t('fieldTitle')}</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="specialty">{t('fieldSpecialty')}</Label>
                <Input
                  id="specialty"
                  value={formData.specialty}
                  onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="email">{t('fieldEmail')}</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label>{t('fieldRole')}</Label>
                <select
                  id="role"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm"
                >
                  <option value="COORDINATOR">Coordinador</option>
                  <option value="CAREER_COMMISSION_MEMBER">Miembro Comisión Carrera</option>
                  <option value="EVALUATION_COMMISSION_MEMBER">Miembro Comisión Evaluación</option>
                  <option value="PAO_TUTOR">Tutor PAO</option>
                </select>
              </div>
            </div>
            <div>
              <Label>{t('fieldPhoto')}</Label>
              <div className="mt-1 space-y-2">
                <Input
                  placeholder="https://..."
                  value={formData.photo}
                  onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                />
                <SupabaseUpload
                  value={formData.photo}
                  onChange={(url) => setFormData({ ...formData, photo: url })}
                  label={tAdmin('upload.photoLabel')}
                  maxDimension={800}
                />
              </div>
            </div>
            <Button type="submit" disabled={submitting}>
              {submitting ? t('submitting') : t('submit')}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('listTitle')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border">
            {teachers.length === 0 ? (
              <div className="py-4 text-center text-muted-foreground">{t('empty')}</div>
            ) : (
              teachers.map((item) => (
                <div key={item.id} className="py-4">
                  {editingId === item.id ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Input
                          placeholder={t('fieldName')}
                          value={editData.name}
                          onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        />
                        <Input
                          placeholder={t('fieldTitle')}
                          value={editData.title}
                          onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                        />
                        <Input
                          placeholder={t('fieldSpecialty')}
                          value={editData.specialty}
                          onChange={(e) => setEditData({ ...editData, specialty: e.target.value })}
                        />
                        <Input
                          placeholder={t('fieldEmail')}
                          type="email"
                          value={editData.email}
                          onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                        />
                        <select
                          value={editData.role}
                          onChange={(e) => setEditData({ ...editData, role: e.target.value })}
                          className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm"
                        >
                          <option value="COORDINATOR">Coordinador</option>
                          <option value="CAREER_COMMISSION_MEMBER">Miembro Comisión Carrera</option>
                          <option value="EVALUATION_COMMISSION_MEMBER">Miembro Comisión Evaluación</option>
                          <option value="PAO_TUTOR">Tutor PAO</option>
                        </select>
                        <div className="space-y-1">
                          <Input
                            placeholder="https://..."
                            value={editData.photo}
                            onChange={(e) => setEditData({ ...editData, photo: e.target.value })}
                          />
                          <SupabaseUpload
                            value={editData.photo}
                            onChange={(url) => setEditData({ ...editData, photo: url })}
                            label={tAdmin('upload.photoLabel')}
                            maxDimension={800}
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" disabled={submitting} onClick={() => handleUpdate(item.id)}>
                          {submitting ? tAdmin('saving') : t('submitEdit')}
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>
                          {tAdmin('cancel')}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {item.photo ? (
                          <Image
                            src={item.photo}
                            alt={item.name}
                            width={44}
                            height={44}
                            unoptimized={isLocalImageUrl(item.photo)}
                            className="w-11 h-11 rounded-full object-cover shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-muted flex items-center justify-center text-base font-bold text-muted-foreground shrink-0">
                            {item.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-medium truncate">{item.name}</p>
                          {item.title && <p className="text-sm text-primary truncate">{item.title}</p>}
                          {item.specialty && <p className="text-sm text-muted-foreground truncate">{item.specialty}</p>}
                          {item.email && <p className="text-xs text-muted-foreground truncate">{item.email}</p>}
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <Button onClick={() => handleEdit(item)} variant="outline" size="sm">
                          {tAdmin('edit')}
                        </Button>
                        {isAdmin && (
                          <Button onClick={() => handleDelete(item.id)} variant="destructive" size="sm">
                            {t('delete')}
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}