import { useMemo } from "react"
import { useAssignments } from "./useAssignments"

export const useAverageGrade = (courseId) => {
  const { assignments } = useAssignments()

  return useMemo(() => {
    const courseAssignments = Object.values(assignments).filter(
      a => a.courseId === courseId
    )

    if (courseAssignments.length === 0) return null

    const grades = courseAssignments
      .map(a => {
        // Prefer saved grade data from localStorage
        let grade = null
        let maxGrade = 5
        const savedGradeData = localStorage.getItem(`gradeData_${a.id}`)
        if (savedGradeData) {
          try {
            const parsed = JSON.parse(savedGradeData)
            grade = parsed.grade !== null && parsed.grade !== undefined ? Number(parsed.grade) : null
            maxGrade = parsed.maxGrade > 0 ? Number(parsed.maxGrade) : 5
          } catch (error) {
            console.error(`Error parsing grade data for assignment ${a.id}:`, error)
          }
        } else {
          // Fallback to initial assignment data
          grade = a.grade !== null && a.grade !== undefined ? Number(a.grade) : null
          maxGrade = a.maxGrade > 0 ? Number(a.maxGrade) : 5
        }

        if (grade === null) return null

        // Normalize to 5-point scale
        const normalized = (grade / maxGrade) * 5
        return normalized
      })
      .filter(g => g !== null && !isNaN(g))

    if (grades.length === 0) return null

    const sum = grades.reduce((acc, g) => acc + g, 0)
    const average = sum / grades.length
    return average.toFixed(2)
  }, [assignments, courseId])
}