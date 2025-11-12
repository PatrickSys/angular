import { FrameworkAdapter, FrameworkMetadata } from './interfaces';
import { Project, ts } from 'ts-morph';
import * as path from 'path';

export class AngularAdapter implements FrameworkAdapter {
  private project: Project;

  constructor() {
    this.project = new Project();
  }

  public getName(): string {
    return 'angular';
  }

  public extractMetadata(filePath: string): FrameworkMetadata[] {
    if (!filePath.endsWith('.ts')) {
      return [];
    }

    const sourceFile = this.project.addSourceFileAtPath(filePath);
    const metadata: FrameworkMetadata[] = [];

    sourceFile.getClasses().forEach(classDeclaration => {
      let classType = 'Class';
      classDeclaration.getDecorators().forEach(decorator => {
        const decoratorName = decorator.getName();
        if (decoratorName === 'Component') {
          classType = 'Component';
        } else if (decoratorName === 'Directive') {
          classType = 'Directive';
        } else if (decoratorName === 'Injectable') {
          classType = 'Injectable';
        } else if (decoratorName === 'NgModule') {
          classType = 'NgModule';
        } else if (decoratorName === 'Pipe') {
          classType = 'Pipe';
        }
      });

      metadata.push({
        name: classDeclaration.getName() || 'Unnamed',
        type: classType,
        filePath: filePath,
        startLine: classDeclaration.getStartLineNumber(),
        endLine: classDeclaration.getEndLineNumber(),
      });
    });
    this.project.removeSourceFile(sourceFile);
    return metadata;
  }
}
