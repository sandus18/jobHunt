import React from 'react'

const Modal = ({ show, title, children, onClose, onConfirm, confirmText = 'Confirm', confirmVariant = 'danger', hideFooter = false }) => {
  if (!show) return null

  return (
    <>
      <div className="modal d-block" tabIndex="-1" role="dialog">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content border-0 shadow rounded-4">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-semibold">{title}</h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>
            <div className="modal-body">{children}</div>
            {!hideFooter && (
              <div className="modal-footer border-0">
                <button className="btn btn-light" onClick={onClose}>
                  Cancel
                </button>
                <button className={`btn btn-${confirmVariant}`} onClick={onConfirm}>
                  {confirmText}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </>
  )
}

export default Modal
