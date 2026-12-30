import test from "node:test";

import assert from "node:assert/strict";

import {
    A4_PAGE,
    A4_PAGE_PX,
    mmToPx,
    pxToMm,
    getContentHeight,
    getContentWidth
} from "../src/config/resumePageConfig.js";


// Test 1

test("A4 width should be 210mm", () => {

    assert.equal(A4_PAGE.width, 210);

});


// Test 2

test("A4 height should be 297mm", () => {

    assert.equal(A4_PAGE.height, 297);

});


// Test 3

test("One inch should equal 96 CSS pixels", () => {

    assert.ok(Math.abs(mmToPx(25.4) - 96) < 0.001);

});


// Test 4

test("A4 pixel width should round to 794", () => {

    assert.equal(Math.round(A4_PAGE_PX.width), 794);

});


// Test 5

test("A4 pixel height should round to 1123", () => {

    assert.equal(Math.round(A4_PAGE_PX.height), 1123);

});


// Test 6

test("Content height with 15mm margins", () => {

    assert.equal(getContentHeight(15, 15), 267);

});


// Test 7

test("Content width with 15mm margins", () => {

    assert.equal(getContentWidth(15, 15), 180);

});


// Test 8

test("Pixel conversion should be reversible", () => {

    const original = 297;

    const converted = pxToMm(mmToPx(original));

    assert.ok(Math.abs(converted - original) < 0.001);

});