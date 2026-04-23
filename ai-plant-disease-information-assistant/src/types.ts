/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AnalysisResult {
  disease: string;
  description: string;
  symptoms: string[];
  causes: string;
  prevention: string;
  treatment: string;
}

export interface AnalysisInput {
  plant: string;
  issue: string;
}
