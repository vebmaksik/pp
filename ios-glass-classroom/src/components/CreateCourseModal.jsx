import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Palette } from 'lucide-react';
import { courseColors } from '../hooks/useCourses';
import { useTheme } from '../context/ThemeContext';

const CreateCourseModal = ({ isOpen, onClose, onCreateCourse }) => {
  const { isDark } = useTheme()
  const [formData, setFormData] = useState({
    title: '',
    teacher: '',
    color: 'blue',
    customColor: '#FF6B6B'
  });

  const [errors, setErrors] = useState({});
  const [showCustomColorPicker, setShowCustomColorPicker] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Название курса обязательно';
    }
    if (!formData.teacher.trim()) {
      newErrors.teacher = 'Имя преподавателя обязательно';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const courseData = {
      title: formData.title,
      teacher: formData.teacher,
      color: formData.color,
      customColor: formData.color === 'custom' ? formData.customColor : undefined
    };

    onCreateCourse(courseData);

    setFormData({
      title: '',
      teacher: '',
      color: 'blue',
      customColor: '#FF6B6B'
    });
    setErrors({});
    setShowCustomColorPicker(false);
    onClose();
  };

  const handleClose = () => {
    setFormData({
      title: '',
      teacher: '',
      color: 'blue',
      customColor: '#FF6B6B'
    });
    setErrors({});
    setShowCustomColorPicker(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={(e) => e.target === e.currentTarget && handleClose()}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 w-full max-w-md relative shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Создать новый курс
              </h2>
              <button
                onClick={handleClose}
                className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                  isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                }`}
                style={{
                  border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
                }}
              >
                <X className="w-5 h-5 text-gray-900 dark:text-white" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Название курса
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Например: Математика"
                  className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl 
                             text-gray-900 dark:text-white 
                             placeholder-gray-500 dark:placeholder-gray-400 
                             focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                />
                {errors.title && (
                  <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.title}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Преподаватель
                </label>
                <input
                  type="text"
                  value={formData.teacher}
                  onChange={(e) => setFormData(prev => ({ ...prev, teacher: e.target.value }))}
                  placeholder="Например: Иванов И.И."
                  className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl 
                             text-gray-900 dark:text-white 
                             placeholder-gray-500 dark:placeholder-gray-400 
                             focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                />
                {errors.teacher && (
                  <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.teacher}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  Цвет карточки
                </label>
                <div className="grid grid-cols-6 gap-2 mb-3">
                  {courseColors.map((color) => (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, color: color.id }));
                        setShowCustomColorPicker(false);
                      }}
                      className={`
                        w-10 h-10 rounded-xl bg-gradient-to-r ${color.class} 
                        transition-all duration-200 relative
                        ${formData.color === color.id 
                          ? 'ring-2 ring-blue-500 scale-110' 
                          : 'hover:scale-105'
                        }
                      `}
                      title={color.name}
                    >
                      {formData.color === color.id && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <div className="w-3 h-3 bg-white rounded-full shadow-lg" />
                        </motion.div>
                      )}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setFormData(prev => ({ ...prev, color: 'blue' }));
                      setShowCustomColorPicker(true);
                    }}
                    className={`
                      w-10 h-10 rounded-xl border-2 transition-all duration-200 relative
                      ${formData.color === 'custom' 
                        ? 'ring-2 ring-blue-500 scale-110 border-blue-500' 
                        : 'hover:scale-105 border-gray-400 dark:border-gray-600'
                      }
                    `}
                    style={{ 
                      background: `linear-gradient(to right, ${formData.customColor}, ${formData.customColor}90)`
                    }}
                    title="Выбрать свой цвет"
                  >
                    {formData.color === 'custom' && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <div className="w-3 h-3 bg-white rounded-full shadow-lg" />
                      </motion.div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Palette className="w-4 h-4 text-white" />
                    </div>
                  </button>
                </div>

                {showCustomColorPicker && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-3 p-3 bg-gray-100 dark:bg-gray-800 rounded-xl"
                  >
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Выберите свой цвет
                    </label>
                    <div className="flex-1 p-1 border border-gray-200 dark:border-gray-600 rounded-2xl">
                      <div className="w-full h-12 rounded-2xl overflow-hidden">
                        <input
                          type="color"
                          value={formData.customColor}
                          onChange={(e) => setFormData(prev => ({ 
                            ...prev, 
                            customColor: e.target.value,
                            color: 'custom'
                          }))}
                          className="w-full h-full bg-transparent border-0 cursor-pointer"
                          style={{
                            borderRadius: '1rem',
                            WebkitAppearance: 'none',
                            MozAppearance: 'none',
                            appearance: 'none'
                          }}
                        />
                      </div>
                    </div>
                    <div className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                      Выбранный цвет: {formData.customColor}
                    </div>
                  </motion.div>
                )}
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 px-4 py-3 bg-gray-200 dark:bg-gray-700 rounded-xl 
                             text-gray-900 dark:text-white font-medium 
                             hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl 
                             text-white font-medium hover:from-blue-600 hover:to-purple-700 
                             transition-all shadow-lg hover:shadow-xl"
                >
                  Создать курс
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CreateCourseModal;
