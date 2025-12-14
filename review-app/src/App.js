import { useState } from 'react';

export default function App() {
  const [reviews, setReviews] = useState([]);
  const [formData, setFormData] = useState({
    lecturerName: '',
    courseName: '',
    semester: '',
    teachingQuality: 5,
    communication: 5,
    availability: 5,
    courseContent: 5,
    feedback: ''
  });

  const [showForm, setShowForm] = useState(true);

  // Handle form submission
  const handleSubmit = () => {
    if (!formData.lecturerName || !formData.courseName || !formData.semester) {
      alert('Please fill in all required fields');
      return;
    }

    const newReview = {
      ...formData,
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      avgRating: (
        (parseInt(formData.teachingQuality) + parseInt(formData.communication) + parseInt(formData.availability) + parseInt(formData.courseContent)) / 4
      ).toFixed(1)
    };

    // Add new review to the list
    setReviews([newReview, ...reviews]);

    // Reset form data
    setFormData({
      lecturerName: '',
      courseName: '',
      semester: '',
      teachingQuality: 5,
      communication: 5,
      availability: 5,
      courseContent: 5,
      feedback: ''
    });

    // Hide the form after submission
    setShowForm(false);
  };

  // Handle input field changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div style={styles.container}>
      {/* Header section */}
      <div style={styles.header}>
        <h1 style={styles.h1}>MMU Lecturer Performance Review System</h1>
        <p style={styles.subtitle}>End of Semester Feedback</p>
      </div>

      {/* Button for toggling form */}
      <div style={styles.actions}>
        <button
          style={styles.btnPrimary}
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'View Reviews' : 'New Review'}
        </button>
      </div>

      {/* Show Form or Reviews based on state */}
      {showForm ? (
        <div style={styles.formContainer}>
          <h2 style={styles.h2}>Submit Review</h2>

          {/* Basic info inputs */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Lecturer Name *</label>
            <input
              style={styles.input}
              type="text"
              name="lecturerName"
              value={formData.lecturerName}
              onChange={handleChange}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Course Name *</label>
            <input
              style={styles.input}
              type="text"
              name="courseName"
              value={formData.courseName}
              onChange={handleChange}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Semester *</label>
            <input
              style={styles.input}
              type="text"
              name="semester"
              placeholder="e.g., Fall 2024"
              value={formData.semester}
              onChange={handleChange}
            />
          </div>

          {/* Rating slider inputs */}
          <div style={styles.ratingSection}>
            <h3 style={styles.h3}>Rate Performance (1-10)</h3>
            {['teachingQuality', 'communication', 'availability', 'courseContent'].map((ratingKey) => (
              <div key={ratingKey} style={styles.formGroup}>
                <label style={styles.label}>
                  {ratingKey.replace(/([A-Z])/g, ' $1')}: {formData[ratingKey]}
                </label>
                <input
                  style={styles.range}
                  type="range"
                  name={ratingKey}
                  min="1"
                  max="10"
                  value={formData[ratingKey]}
                  onChange={handleChange}
                />
              </div>
            ))}
          </div>

          {/* Feedback textarea */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Additional Feedback</label>
            <textarea
              style={styles.textarea}
              name="feedback"
              rows="4"
              value={formData.feedback}
              onChange={handleChange}
              placeholder="Share your thoughts and suggestions..."
            />
          </div>

          {/* Submit button */}
          <button style={styles.btnSubmit} onClick={handleSubmit}>
            Submit Review
          </button>
        </div>
      ) : (
        // Reviews List view
        <div style={styles.reviewsContainer}>
          <h2 style={styles.h2}>Submitted Reviews ({reviews.length})</h2>
          {reviews.length === 0 ? (
            <p style={styles.noReviews}>No reviews yet. Submit your first review ●'◡'●</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} style={styles.reviewCard}>
                {/* Review header with name and average rating */}
                <div style={styles.reviewHeader}>
                  <div>
                    <h3 style={styles.h3}>{review.lecturerName}</h3>
                    <p style={styles.courseInfo}>
                      {review.courseName} - {review.semester}
                    </p>
                  </div>
                  <div style={styles.avgRating}>
                    <span style={styles.ratingNumber}>{review.avgRating}</span>
                    <span style={styles.ratingLabel}>/10</span>
                  </div>
                </div>

                {/* Individual ratings */}
                <div style={styles.ratingsGrid}>
                  {['Teaching Quality', 'Communication', 'Availability', 'Course Content'].map((label, index) => (
                    <div key={index} style={styles.ratingItem}>
                      <span style={styles.ratingLabelSmall}>{label}</span>
                      <span style={styles.ratingValue}>{review[label.replace(/\s+/g, '').toLowerCase()]}/10</span>
                    </div>
                  ))}
                </div>

                {/* Feedback text if provided */}
                {review.feedback && (
                  <div style={styles.feedbackSection}>
                    <strong>Feedback:</strong>
                    <p style={styles.feedbackText}>{review.feedback}</p>
                  </div>
                )}

                {/* Submission date */}
                <div style={styles.reviewFooter}>
                  <span style={styles.reviewDate}>Submitted: {review.date}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

//styles section






const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh'
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
    padding: '20px',
    backgroundColor: '#2c3e50',
    color: 'white',
    borderRadius: '8px'
  },
    h1: {
    margin: '0 0 10px 0',
    fontSize: '28px'
  },
    h2: {
    margin: '0 0 20px 0',
    fontSize: '24px',
    color: '#2c3e50'
  },}

