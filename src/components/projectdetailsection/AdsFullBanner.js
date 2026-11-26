"use client";
import Image from "next/image";
import React from "react";
import { Card, CardBody } from "reactstrap";
import banimg from "../../assets/images/adspro.jpg"
import Link from "next/link";
import { IMAGE_URL } from "../../utils/api-config";
const AdsFullBanner = ({ ad }) => {
    return (
        <>
            {
                ad ? "" :
                    <Card className="mt-0" data-aos="fade-up">
                        <Link href="#" className="w-100">
                            <CardBody className="p-2">
                                <Image
                                    src={`${IMAGE_URL}${banimg}`}
                                    alt="Digi Estate Group"
                                    width={1200}
                                    height={300}
                                    className="w-100 rounded-3"
                                    style={{
                                        height: "170px", // adjust as needed
                                        objectFit: "cover",
                                    }}
                                />
                            </CardBody>
                        </Link>
                    </Card>
            }
            {/* <Card className="mt-0" data-aos="fade-up">
                <Link href="#" className="w-100">
                    <CardBody className="p-2">
                        <Image
                            src={`${IMAGE_URL}${ad}`}
                            alt="Digi Estate Group"
                            width={1200}
                            height={300}
                            className="w-100 rounded-3"
                            style={{
                                height: "170px", // adjust as needed
                                objectFit: "cover",
                            }}
                        />
                    </CardBody>
                </Link>
            </Card> */}

        </>
    );
};
export default AdsFullBanner;