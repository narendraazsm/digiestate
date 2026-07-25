"use client";
import React from "react";
import {
  Offcanvas,
  OffcanvasHeader,
  OffcanvasBody,
} from "reactstrap";

const ProjectAboutOffcanvas = ({ isAboutOpen, toggle,title,about }) => {
  return (
    <Offcanvas
      direction="end"
      isOpen={isAboutOpen}
      toggle={toggle}
      className="w-75"
    >
      <OffcanvasHeader toggle={toggle} className="fw-bold">
        About {title}
      </OffcanvasHeader>

      <OffcanvasBody>
        {/* ================= NOTE ================= */}
        <p className="small text-muted mt-3">
          {about}
        </p>
      </OffcanvasBody>
    </Offcanvas>
  );
};

export default ProjectAboutOffcanvas;
