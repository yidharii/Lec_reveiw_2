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
  },
 h3: {
    margin: '0 0 10px 0',
    fontSize: '20px',
    color: '#2c3e50'
  },
   subtitle: {
    margin: 0,
    fontSize: '16px',
    opacity: 0.9
  },
  actions: {
    textAlign: 'center',
    marginBottom: '20px'
  },
  btnPrimary: {
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#2d4c60ff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
   formContainer: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  formGroup: {
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: 'bold',
    color: '#333'
  },
  input: {
    width: '100%',
    padding: '10px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    boxSizing: 'border-box'
  },
  textarea: {
    width: '100%',
    padding: '10px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    boxSizing: 'border-box',
    resize: 'vertical',
    fontFamily: 'Arial, sans-serif'
  },
  range: {
    width: '100%',
    cursor: 'pointer'
  },
  ratingSection: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '4px',
    marginBottom: '20px'
  },
  btnSubmit: {
    width: '100%',
    padding: '14px',
    fontSize: '16px',
    backgroundColor: '#13415fff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  reviewsContainer: {
    marginTop: '20px'
  },
  noReviews: {
    textAlign: 'center',
    padding: '40px',
    color: '#999',
    fontSize: '16px'
  },
  reviewCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(18, 33, 117, 0.1)'
  },
  reviewHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px',
    paddingBottom: '15px',
    borderBottom: '2px solid #ecf0f1'
  },
  courseInfo: {
    margin: 0,
    color: '#7f8c8d',
    fontSize: '14px'
  },
  avgRating: {
    textAlign: 'center',
    backgroundColor: '#3498db',
    color: 'white',
    padding: '10px 15px',
    borderRadius: '8px'
  },
  ratingLabel: {
    fontSize: '14px',
    display: 'block'
  },
  ratingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '15px',
    marginBottom: '15px'
  },
  ratingItem: {
    backgroundColor: '#ecf0f1',
    padding: '12px',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  ratingLabelSmall: {
    fontSize: '13px',
    color: '#555',
    fontWeight: 'bold'
  },
  ratingValue: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  feedbackSection: {
    marginTop: '15px',
    padding: '15px',
    backgroundColor: '#f9f9f9',
    borderRadius: '4px',
    borderLeft: '4px solid #3498db'
  },
    feedbackText: {
    margin: '8px 0 0 0',
    color: '#555',
    lineHeight: '1.6'
  },
  reviewFooter: {
    marginTop: '15px',
    paddingTop: '10px',
    borderTop: '1px solid #ecf0f1'
  },
  reviewDate: {
    fontSize: '12px',
    color: '#999'
  }
  //i tried to maintain one color scheme but i honestly couldnt be bothered.

}

