/**
 * Edoomate Lesson API Type Definitions
 * Represents the official response structure for GET /api/lesson/{id}
 */

/**
 * Valid element types supported by a lesson
 * @typedef {'test' | 'readable' | 'video' | 'topic'} LessonElementType
 */

/**
 * Normalized lesson element representing test, readable, video, or topic
 * @typedef {Object} LessonElement
 * @property {LessonElementType} element_type - Type of element ('test', 'readable', 'video', 'topic')
 * @property {number|string} element_id - Unique element ID
 * @property {string} title - Title of the element
 * @property {string|null} description - Element description or null
 * @property {number} order - Display order sequence (used for sorting)
 * @property {number} original_order - Original order from backend response
 * @property {string|null} thumbnail_image_url - High-res thumbnail or banner URL
 * @property {string|null} thumbnail_url - Standard thumbnail URL
 * @property {boolean} is_completed - Whether element is completed
 * @property {boolean} is_locked - Whether element is locked
 * @property {boolean} is_unlocked - Whether element is unlocked
 */

/**
 * Breakdown of elements by category in lesson_link_details
 * @typedef {Object} LessonLinkDetails
 * @property {LessonElement[]} [test] - Array of test/MCQ elements
 * @property {LessonElement[]} [readable] - Array of study material/readable elements
 * @property {LessonElement[]} [video] - Array of video lesson elements
 * @property {LessonElement[]} [topic] - Array of topic elements
 */

/**
 * Lesson metadata counts and completion status
 * @typedef {Object} LessonDetailsMeta
 * @property {number} total_elements - Total count of all elements in the lesson
 * @property {number} total_tests - Count of test elements
 * @property {number} total_videos - Count of video elements
 * @property {number} total_readables - Count of readable elements
 * @property {number} total_topics - Count of topic elements
 * @property {number} completed_elements - Count of completed elements
 * @property {number} unlocked_elements - Count of unlocked elements
 * @property {boolean} is_completed - Whether the overall lesson is marked completed
 * @property {boolean} [is_locked] - Whether the lesson is locked
 * @property {boolean} [is_unlocked] - Whether the lesson is unlocked
 * @property {string|number} [duration] - Estimated duration
 * @property {string|number} [test_duration] - Estimated test duration
 */

/**
 * Normalized Lesson API Response Data
 * @typedef {Object} LessonData
 * @property {number|string} id - Lesson ID
 * @property {string} lesson_name - Lesson name
 * @property {string} [grade] - Registered grade (e.g., 'V', 'VII')
 * @property {string} [subject] - Subject name (e.g., 'SCIENCE', 'ENGLISH')
 * @property {string} [description] - Rich HTML or text description
 * @property {string|null} [lesson_image] - Raw lesson image filename
 * @property {number} [status] - Active status (1 = active)
 * @property {string|null} [lesson_image_url] - Full URL to lesson image
 * @property {LessonLinkDetails} lesson_link_details - Link details grouped by type
 * @property {LessonElement[]} elements - All four element types merged and sorted by order ascending
 * @property {LessonDetailsMeta} lesson_details - Aggregated counts and progress
 */

