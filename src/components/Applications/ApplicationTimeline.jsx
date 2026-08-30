import React from 'react'

const baseStages = ['Applied', 'Screening', 'Interview']

const ApplicationTimeline = ({ status }) => {
  const finalStage = status === 'Rejected' ? 'Rejected' : status === 'Offer' ? 'Offer' : null
  const stages = finalStage ? [...baseStages, finalStage] : [...baseStages, 'Offer']

  const stageIndex = stages.indexOf(status)
  const activeIndex = stageIndex === -1 ? -1 : stageIndex

  return (
    <div className="d-flex align-items-start">
      {stages.map((stage, idx) => (
        <React.Fragment key={stage}>
          <div className="d-flex flex-column align-items-center" style={{ minWidth: 90 }}>
            <div
              className="jh-timeline-dot"
              style={{
                backgroundColor: idx <= activeIndex ? '#0f9b8e' : '#fff',
                borderColor: idx <= activeIndex ? '#0f9b8e' : '#e6e9f0',
              }}
            ></div>
            <div className={`small mt-2 text-center ${idx <= activeIndex ? 'fw-semibold' : 'text-muted'}`}>
              {stage}
            </div>
          </div>
          {idx < stages.length - 1 && (
            <div
              className="jh-timeline-line mt-1"
              style={{ backgroundColor: idx < activeIndex ? '#0f9b8e' : '#e6e9f0', marginTop: 6 }}
            ></div>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

export default ApplicationTimeline
