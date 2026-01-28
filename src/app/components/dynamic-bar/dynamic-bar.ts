import { Component, effect, signal } from '@angular/core';
import { scaleBand, scaleLinear } from 'd3';
import { select } from 'd3-selection';

@Component({
  selector: 'app-dynamic-bar',
  imports: [],
  templateUrl: './dynamic-bar.html',
  styleUrl: './dynamic-bar.scss',
})
export class DynamicBar {
  //signal for dynamic data
  data = signal<number[]>([5, 10, 15, 20, 25]);

  constructor() {
    effect(() => {
      this.drawChart();
    });
  }

  // Add random value on button click
  addData(): void {
    this.data.update((values) => [...values, Math.floor(Math.random() * 30) + 1]);
    console.log("A random Data added at the end of the array",this.data());
    alert("A random bar added to the chart!");
  }

  // Draw the bar chart
  private drawChart(): void {
    const values = this.data();
    const width = 400;
    const height = 200;

    const svg = select('svg').attr('width', width).attr('height', height);

    //clear previous drawing
    svg.selectAll('*').remove();

    // x-axis scale
    const x = scaleBand()
      .domain(values.map((_, i) => i.toString()))
      .range([0, width])
      .padding(0.2);

    // y-axis scale
    const y = scaleLinear().domain([0, 30]).range([height, 0]);

    svg
      .selectAll('rect')
      .data(values)
      .join('rect')
      .attr('x', (_, i) => x(i.toString())!)
      .attr('y', (d) => y(d))
      .attr('width', x.bandwidth())
      .attr('height', (d) => height - y(d))
      .attr('fill', 'yellowgreen')

      //hover effects
      .on('mouseenter', function () {
        select(this).attr('fill', 'navy');
      })
      .on('mouseleave', function () {
        select(this).attr('fill', 'yellowgreen');
      });
  }
}
