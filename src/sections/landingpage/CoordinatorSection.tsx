'use client'

import React from 'react'
import { useSession } from '@/components/session-provider'
import { getTranslations } from 'next-intl/server'

interface Teacher {
  id: string
  name: string
  title: string | null
  specialty: string | null
  photo: string | null
  role: 'COORDINATOR' | 'CAREER_COMMISSION_MEMBER' | 'EVALUATION_COMMISSION_MEMBER' | 'PAO_TUTOR'
}

const CoordinatorSection: React.FC = () => {
  const { data: session } = useSession()
  const t = getTranslations('landingpage')

  // Fetch teachers from the API
  const fetchTeachers = async () => {
    try {
      const res = await fetch('/api/teachers')
      if (res.ok) {
        return await res.json()
      }
      return []
    } catch (e) {
      console.error('Error fetching teachers:', e)
      return []
    }
  }

  const teachers: Teacher[] = await fetchTeachers()

  // Filter for different roles
  const coordinators = teachers.filter(
    (teacher) => teacher.role === 'COORDINATOR'
  )
  const careerCommission = teachers.filter(
    (teacher) => teacher.role === 'CAREER_COMMISSION_MEMBER'
  )
  const evaluationCommission = teachers.filter(
    (teacher) => teacher.role === 'EVALUATION_COMMISSION_MEMBER'
  )
  const paoTutors = teachers.filter(
    (teacher) => teacher.role === 'PAO_TUTOR'
  )

  return (
    <section className="w-full my-10">
      {coordinators.length > 0 || careerCommission.length > 0 || evaluationCommission.length > 0 || paoTutors.length > 0 && (
        <div className="bg-card border border-border rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-blueti dark:text-foreground mb-4">
            {t('coordinatorTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {coordinators.map((teacher) => (
              <div
                key={teacher.id}
                className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-blueti transition-colors"
              >
                {teacher.photo ? (
                  <img
                    src={teacher.photo}
                    alt={teacher.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div
                    className="w-10 h-10 rounded-full bg-blueti text-white flex items-center justify-center font-bold shrink-0"
                  >
                    {teacher.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-medium text-foreground">{teacher.name}</p>
                  {teacher.title && (
                    <p className="text-sm text-primary">{teacher.title}</p>
                  )}
                  {teacher.specialty && (
                    <p className="text-sm text-muted-foreground">{teacher.specialty}</p>
                  )}
                </div>
                <span className="bg-gold/20 text-gold text-xs font-semibold rounded px-2 py-0.5">
                  {t('roleCoordinator')}
                </span>
              </div>
            ))}
            {careerCommission.map((teacher) => (
              <div
                key={teacher.id}
                className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-blueti transition-colors"
              >
                {teacher.photo ? (
                  <img
                    src={teacher.photo}
                    alt={teacher.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div
                    className="w-10 h-10 rounded-full bg-blueti text-white flex items-center justify-center font-bold shrink-0"
                  >
                    {teacher.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-medium text-foreground">{teacher.name}</p>
                  {teacher.title && (
                    <p className="text-sm text-primary">{teacher.title}</p>
                  )}
                  {teacher.specialty && (
                    <p className="text-sm text-muted-foreground">{teacher.specialty}</p>
                  )}
                </div>
                <span className="bg-gold/20 text-gold text-xs font-semibold rounded px-2 py-0.5">
                  {t('roleCareerCommission')}
                </span>
              </div>
            ))}
            {evaluationCommission.map((teacher) => (
              <div
                key={teacher.id}
                className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-blueti transition-colors"
              >
                {teacher.photo ? (
                  <img
                    src={teacher.photo}
                    alt={teacher.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div
                    className="w-10 h-10 rounded-full bg-blueti text-white flex items-center justify-center font-bold shrink-0"
                  >
                    {teacher.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-medium text-foreground">{teacher.name}</p>
                  {teacher.title && (
                    <p className="text-sm text-primary">{teacher.title}</p>
                  )}
                  {teacher.specialty && (
                    <p className="text-sm text-muted-foreground">{teacher.specialty}</p>
                  )}
                </div>
                <span className="bg-gold/20 text-gold text-xs font-semibold rounded px-2 py-0.5">
                  {t('roleEvaluationCommission')}
                </span>
              </div>
            ))}
            {paoTutors.map((teacher) => (
              <div
                key={teacher.id}
                className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-blueti transition-colors"
              >
                {teacher.photo ? (
                  <img
                    src={teacher.photo}
                    alt={teacher.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div
                    className="w-10 h-10 rounded-full bg-blueti text-white flex items-center justify-center font-bold shrink-0"
                  >
                    {teacher.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-medium text-foreground">{teacher.name}</p>
                  {teacher.title && (
                    <p className="text-sm text-primary">{teacher.title}</p>
                  )}
                  {teacher.specialty && (
                    <p className="text-sm text-muted-foreground">{teacher.specialty}</p>
                  )}
                </div>
                <span className="bg-gold/20 text-gold text-xs font-semibold rounded px-2 py-0.5">
                  {t('rolePAOTutor')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default CoordinatorSection