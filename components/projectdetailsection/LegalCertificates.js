"use client";
import React, { useState } from "react";
import {
    Card,
    CardBody,
    Row,
    Col,
    Button,
    Collapse,
} from "reactstrap";
import { FaFileAlt, FaChevronDown, FaChevronUp, FaFilePdf } from "react-icons/fa";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Image from "next/image";
import { IMAGE_URL } from "../../utils/api-config";
import Link from "next/link";

const LegalCertificates = ({ project = {} }) => {
    const [openLightbox, setOpenLightbox] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [collapse, setCollapse] = useState(false);

    const toggleCollapse = () => setCollapse(!collapse);

    const certificates = project?.legalDocuments || [];

    return (
        <section className="pt-0">
            {/* -------- HEADER (STATIC) -------- */}
            <Card className="border-0 bg-light p-3">
                <h5 className="fw-bold mb-1 d-flex align-items-center">
                    <FaFileAlt className="me-2 text-danger" /> Legal Certificates{" "}
                    <span className="badge bg-danger ms-2">Only on DigiEstate</span>
                </h5>
                <p className="text-muted small mb-0">
                    Approved by RERA - With
                    {project?.reraNumber}
                </p>

                {/* -------- DYNAMIC CERTIFICATE ROW -------- */}
                <Row className="mt-3 align-items-start">
                    {certificates.slice(0, 4).map((item, index) => {
                        const fileUrl = `${IMAGE_URL}${item.url}`;
                        const isPdf = item.url?.toLowerCase().endsWith(".pdf");

                        return (
                            <Col key={index} md="3" sm="6" xs="12">
                                <Card className="border-0 shadow-sm">
                                    {item.name && (
                                        <div className="p-2 text-center">
                                            <h6 className="fw-bold mb-0">{item.name}</h6>
                                        </div>
                                    )}

                                    <div
                                        className="position-relative d-flex justify-content-center align-items-center"
                                        style={{
                                            background: "#f8f9fa",
                                        }}
                                    >
                                        {isPdf ? (
                                            <div className="text-center">
                                                <FaFilePdf size={100} color="#dc3545" />
                                                <p className="mt-2 mb-0">PDF Document</p>
                                            </div>
                                        ) : (
                                            <Image
                                                src={fileUrl}
                                                alt={item.title}
                                                width={400}
                                                height={300}
                                                className="rounded"
                                                style={{ width: "100%", height: "auto" }}
                                            />
                                        )}
                                    </div>

                                    <CardBody className="text-center p-2">
                                        <Link
                                            href={fileUrl}
                                            color="danger"
                                            size="sm"
                                            target="_blank"
                                        >
                                            View
                                        </Link>
                                    </CardBody>
                                </Card>
                            </Col>
                        );
                    })}

                    {certificates.length > 4 && (
                        <Col md="12" className="d-flex align-items-center mt-4">
                            <Button
                                color="link"
                                className="p-0 text-danger fw-bold btn-sm"
                                onClick={() => setOpenLightbox(true)}
                            >
                                View All ({certificates.length}) →
                            </Button>
                        </Col>
                    )}
                </Row>
            </Card>

            {/* -------- LIGHTBOX (DYNAMIC) -------- */}
            <Lightbox
                open={openLightbox}
                close={() => setOpenLightbox(false)}
                index={activeIndex}
                slides={certificates.map((item) => ({
                    src: item.image,
                }))}
            />
        </section>
    );
};

export default LegalCertificates;