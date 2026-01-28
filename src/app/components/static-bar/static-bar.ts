import { Component, effect } from '@angular/core';
import { scaleBand, scaleLinear, select } from 'd3';

@Component({
  selector: 'app-static-bar',
  imports: [],
  templateUrl: './static-bar.html',
  styleUrl: './static-bar.scss',
})
export class StaticBar {
  //static input data
  private data = [5, 15, 25, 10];

  constructor() {
    effect(() => {
      this.drawChart();
    });
  }

  private drawChart(): void {
    const svg = select('svg');
    const width = 400;
    const height = 200;

    // x-axis scale
    const x = scaleBand()
      .domain(this.data.map((_, i) => i.toString())) // input values  from data [indexes - 0-3]
      .range([0, width]) // bar width  initially start from 0 to width...then so on
      .padding(0.2); // padding between bars

    // y-axis scale
    const y = scaleLinear()
      .domain([0, 30]) // input values from data [0-25]
      .range([height, 0]);

    // bind data to rects
    svg.selectAll('rect')
    .data(this.data)
    .join('rect')
    .attr('x', (_, i) => x(i.toString())!)
    .attr('y', d => y(d))
    .attr('width', x.bandwidth())
    .attr('height', d => height - y(d))
    .attr('fill', 'teal')

    //hover effects
    .on('mouseover', function() {
      select(this).attr('fill', 'orange');
    })
    .on('mouseout', function() {
      select(this).attr('fill', 'teal');
    });
  }
}
